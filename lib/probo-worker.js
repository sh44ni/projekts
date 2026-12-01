/* =========================================================================
   PROBO WORKER — Off-main-thread procedural geometry & texture construction
   Self-contained factory (zero external imports) so it runs inside a Blob
   Worker in both Next.js (Turbopack) and standalone esbuild IIFE bundles,
   with a direct synchronous fallback if Worker creation is unavailable.
   ========================================================================= */

export function proboWorkerFactory() {
  const DEG = Math.PI / 180;
  const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
  const smooth = (e0, e1, x) => { const t = clamp((x - e0) / (e1 - e0), 0, 1); return t * t * (3 - 2 * t); };

  const H = 2.0, PR = { head: 0.41, neck: 0.025, torso: 0.25, legs: 0.30 };
  const LEG_H = H * PR.legs, TORSO_H = H * PR.torso, NECK_H = H * PR.neck, HEAD_H = H * PR.head;
  const HD = { p: 2.6, bump: HEAD_H * 0.07 };
  HD.b = (HEAD_H - HD.bump) / 2; HD.a = HD.b * 1.3; HD.c = HD.b * 1.1;
  const TD = { rx: TORSO_H * 0.58, ry: TORSO_H * 0.54, rz: TORSO_H * 0.5, k: 0.12, cy: TORSO_H * 0.5, shX: TORSO_H * 0.66, shY: TORSO_H * 0.74 };
  const SCREEN = { bezelW: 0.74, bezelH: 0.60, bezelExp: 3.6, glassW: 0.65, glassH: 0.488, glassExp: 4.2, cy: -0.015 };
  const EMBLEM_SCALE = 0.124;

  class V2 {
    constructor(x = 0, y = 0) { this.x = x; this.y = y; }
    set(x, y) { this.x = x; this.y = y; return this; }
    copy(v) { this.x = v.x; this.y = v.y; return this; }
    clone() { return new V2(this.x, this.y); }
    addScaledVector(v, s) { this.x += v.x * s; this.y += v.y * s; return this; }
    normalize() { const l = Math.sqrt(this.x * this.x + this.y * this.y) || 1; this.x *= 1 / l; this.y *= 1 / l; return this; }
    dot(v) { return this.x * v.x + this.y * v.y; }
    equals(v) { return v.x === this.x && v.y === this.y; }
  }

  class V3 {
    constructor(x = 0, y = 0, z = 0) { this.x = x; this.y = y; this.z = z; }
    set(x, y, z) { this.x = x; this.y = y; this.z = z; return this; }
    copy(v) { this.x = v.x; this.y = v.y; this.z = v.z; return this; }
    clone() { return new V3(this.x, this.y, this.z); }
    add(v) { this.x += v.x; this.y += v.y; this.z += v.z; return this; }
    sub(v) { this.x -= v.x; this.y -= v.y; this.z -= v.z; return this; }
    subScalar(s) { this.x -= s; this.y -= s; this.z -= s; return this; }
    multiplyScalar(s) { this.x *= s; this.y *= s; this.z *= s; return this; }
    divideScalar(s) { return this.multiplyScalar(1 / s); }
    addScaledVector(v, s) { this.x += v.x * s; this.y += v.y * s; this.z += v.z * s; return this; }
    subVectors(a, b) { this.x = a.x - b.x; this.y = a.y - b.y; this.z = a.z - b.z; return this; }
    cross(v) { return this.crossVectors(this, v); }
    crossVectors(a, b) {
      const ax = a.x, ay = a.y, az = a.z, bx = b.x, by = b.y, bz = b.z;
      this.x = ay * bz - az * by; this.y = az * bx - ax * bz; this.z = ax * by - ay * bx;
      return this;
    }
    dot(v) { return this.x * v.x + this.y * v.y + this.z * v.z; }
    lengthSq() { return this.x * this.x + this.y * this.y + this.z * this.z; }
    length() { return Math.sqrt(this.x * this.x + this.y * this.y + this.z * this.z); }
    distanceToSquared(v) { const dx = this.x - v.x, dy = this.y - v.y, dz = this.z - v.z; return dx * dx + dy * dy + dz * dz; }
    distanceTo(v) { return Math.sqrt(this.distanceToSquared(v)); }
    normalize() { return this.divideScalar(this.length() || 1); }
    negate() { this.x = -this.x; this.y = -this.y; this.z = -this.z; return this; }
    angleTo(v) {
      const denominator = Math.sqrt(this.lengthSq() * v.lengthSq());
      if (denominator === 0) return Math.PI / 2;
      const theta = this.dot(v) / denominator;
      return Math.acos(clamp(theta, -1, 1));
    }
    fromArray(a, o = 0) { this.x = a[o]; this.y = a[o + 1]; this.z = a[o + 2]; return this; }
    applyQuaternion(q) {
      const vx = this.x, vy = this.y, vz = this.z, qx = q._x, qy = q._y, qz = q._z, qw = q._w;
      const tx = 2 * (qy * vz - qz * vy), ty = 2 * (qz * vx - qx * vz), tz = 2 * (qx * vy - qy * vx);
      this.x = vx + qw * tx + qy * tz - qz * ty;
      this.y = vy + qw * ty + qz * tx - qx * tz;
      this.z = vz + qw * tz + qx * ty - qy * tx;
      return this;
    }
    applyMatrix3(e) {
      const x = this.x, y = this.y, z = this.z;
      this.x = e[0] * x + e[3] * y + e[6] * z;
      this.y = e[1] * x + e[4] * y + e[7] * z;
      this.z = e[2] * x + e[5] * y + e[8] * z;
      return this;
    }
    applyNormalMatrix(e) { return this.applyMatrix3(e).normalize(); }
    applyMatrix4(e) {
      const x = this.x, y = this.y, z = this.z;
      const w = 1 / (e[3] * x + e[7] * y + e[11] * z + e[15]);
      this.x = (e[0] * x + e[4] * y + e[8] * z + e[12]) * w;
      this.y = (e[1] * x + e[5] * y + e[9] * z + e[13]) * w;
      this.z = (e[2] * x + e[6] * y + e[10] * z + e[14]) * w;
      return this;
    }
  }

  class Quat {
    constructor(x = 0, y = 0, z = 0, w = 1) { this._x = x; this._y = y; this._z = z; this._w = w; }
    setFromAxisAngle(axis, angle) {
      const halfAngle = angle / 2, s = Math.sin(halfAngle);
      this._x = axis.x * s; this._y = axis.y * s; this._z = axis.z * s; this._w = Math.cos(halfAngle);
      return this;
    }
    setFromUnitVectors(vFrom, vTo) {
      let r = vFrom.dot(vTo) + 1;
      if (r < 1e-8) {
        r = 0;
        if (Math.abs(vFrom.x) > Math.abs(vFrom.z)) { this._x = -vFrom.y; this._y = vFrom.x; this._z = 0; this._w = r; }
        else { this._x = 0; this._y = -vFrom.z; this._z = vFrom.y; this._w = r; }
      } else {
        this._x = vFrom.y * vTo.z - vFrom.z * vTo.y;
        this._y = vFrom.z * vTo.x - vFrom.x * vTo.z;
        this._z = vFrom.x * vTo.y - vFrom.y * vTo.x;
        this._w = r;
      }
      let l = Math.sqrt(this._x * this._x + this._y * this._y + this._z * this._z + this._w * this._w);
      if (l === 0) { this._x = 0; this._y = 0; this._z = 0; this._w = 1; }
      else { l = 1 / l; this._x *= l; this._y *= l; this._z *= l; this._w *= l; }
      return this;
    }
  }

  function makeIndexArray(indices) {
    let max = 0;
    for (let i = 0; i < indices.length; i++) if (indices[i] >= 65535) { max = 65535; break; }
    return max >= 65535 ? new Uint32Array(indices) : new Uint16Array(indices);
  }

  function computeBounds(g) {
    const pos = g.position, n = pos.length;
    let minX = Infinity, minY = Infinity, minZ = Infinity, maxX = -Infinity, maxY = -Infinity, maxZ = -Infinity;
    for (let i = 0; i < n; i += 3) {
      const x = pos[i], y = pos[i + 1], z = pos[i + 2];
      if (x < minX) minX = x; if (y < minY) minY = y; if (z < minZ) minZ = z;
      if (x > maxX) maxX = x; if (y > maxY) maxY = y; if (z > maxZ) maxZ = z;
    }
    const cx = (minX + maxX) * 0.5, cy = (minY + maxY) * 0.5, cz = (minZ + maxZ) * 0.5;
    let maxRadiusSq = 0;
    for (let i = 0; i < n; i += 3) {
      const dx = cx - pos[i], dy = cy - pos[i + 1], dz = cz - pos[i + 2];
      maxRadiusSq = Math.max(maxRadiusSq, dx * dx + dy * dy + dz * dz);
    }
    g.bbox = new Float64Array([minX, minY, minZ, maxX, maxY, maxZ]);
    g.bsphere = new Float64Array([cx, cy, cz, Math.sqrt(maxRadiusSq)]);
    return g;
  }

  function getNormalMatrix(me) {
    const te = [
      me[0], me[1], me[2],
      me[4], me[5], me[6],
      me[8], me[9], me[10]
    ];
    const n11 = te[0], n21 = te[1], n31 = te[2], n12 = te[3], n22 = te[4], n32 = te[5], n13 = te[6], n23 = te[7], n33 = te[8];
    const t11 = n33 * n22 - n32 * n23, t12 = n32 * n13 - n33 * n12, t13 = n23 * n12 - n22 * n13;
    const det = n11 * t11 + n21 * t12 + n31 * t13;
    if (det === 0) return [0, 0, 0, 0, 0, 0, 0, 0, 0];
    const detInv = 1 / det;
    te[0] = t11 * detInv; te[1] = (n31 * n23 - n33 * n21) * detInv; te[2] = (n32 * n21 - n31 * n22) * detInv;
    te[3] = t12 * detInv; te[4] = (n33 * n11 - n31 * n13) * detInv; te[5] = (n31 * n12 - n32 * n11) * detInv;
    te[6] = t13 * detInv; te[7] = (n21 * n13 - n23 * n11) * detInv; te[8] = (n22 * n11 - n21 * n12) * detInv;
    let tmp;
    tmp = te[1]; te[1] = te[3]; te[3] = tmp;
    tmp = te[2]; te[2] = te[6]; te[6] = tmp;
    tmp = te[5]; te[5] = te[7]; te[7] = tmp;
    return te;
  }

  function applyMatrix4ToGeo(g, me) {
    const pos = g.position, nor = g.normal, v = new V3();
    for (let i = 0; i < pos.length; i += 3) {
      v.set(pos[i], pos[i + 1], pos[i + 2]).applyMatrix4(me);
      pos[i] = v.x; pos[i + 1] = v.y; pos[i + 2] = v.z;
    }
    if (nor) {
      const nm = getNormalMatrix(me);
      for (let i = 0; i < nor.length; i += 3) {
        v.set(nor[i], nor[i + 1], nor[i + 2]).applyNormalMatrix(nm);
        nor[i] = v.x; nor[i + 1] = v.y; nor[i + 2] = v.z;
      }
    }
    if (g.bbox) computeBounds(g);
    return g;
  }

  function rotateXGeo(g, angle) {
    const c = Math.cos(angle), s = Math.sin(angle);
    return applyMatrix4ToGeo(g, [1, 0, 0, 0, 0, c, s, 0, 0, -s, c, 0, 0, 0, 0, 1]);
  }
  function scaleGeo(g, x, y, z) {
    return applyMatrix4ToGeo(g, [x, 0, 0, 0, 0, y, 0, 0, 0, 0, z, 0, 0, 0, 0, 1]);
  }
  function translateGeo(g, x, y, z) {
    return applyMatrix4ToGeo(g, [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, x, y, z, 1]);
  }

  function sphereGeo(radius = 1, widthSegments = 32, heightSegments = 16, phiStart = 0, phiLength = Math.PI * 2, thetaStart = 0, thetaLength = Math.PI) {
    widthSegments = Math.max(3, Math.floor(widthSegments));
    heightSegments = Math.max(2, Math.floor(heightSegments));
    const thetaEnd = Math.min(thetaStart + thetaLength, Math.PI);
    let index = 0;
    const grid = [], indices = [], vertices = [], normals = [], uvs = [];
    const vertex = new V3(), normal = new V3();
    for (let iy = 0; iy <= heightSegments; iy++) {
      const verticesRow = [], v = iy / heightSegments, theta = thetaStart + v * thetaLength;
      const y = radius * Math.cos(theta), ringRadius = Math.sqrt(radius * radius - y * y);
      let uOffset = 0;
      if (iy === 0 && thetaStart === 0) uOffset = 0.5 / widthSegments;
      else if (iy === heightSegments && thetaEnd === Math.PI) uOffset = -0.5 / widthSegments;
      for (let ix = 0; ix <= widthSegments; ix++) {
        const u = ix / widthSegments, phi = phiStart + u * phiLength;
        vertex.x = -ringRadius * Math.cos(phi); vertex.y = y; vertex.z = ringRadius * Math.sin(phi);
        vertices.push(vertex.x, vertex.y, vertex.z);
        normal.copy(vertex).normalize();
        normals.push(normal.x, normal.y, normal.z);
        uvs.push(u + uOffset, 1 - v);
        verticesRow.push(index++);
      }
      grid.push(verticesRow);
    }
    for (let iy = 0; iy < heightSegments; iy++) {
      for (let ix = 0; ix < widthSegments; ix++) {
        const a = grid[iy][ix + 1], b = grid[iy][ix], c = grid[iy + 1][ix], d = grid[iy + 1][ix + 1];
        if (iy !== 0 || thetaStart > 0) indices.push(a, b, d);
        if (iy !== heightSegments - 1 || thetaEnd < Math.PI) indices.push(b, c, d);
      }
    }
    return {
      position: new Float32Array(vertices),
      normal: new Float32Array(normals),
      uv: new Float32Array(uvs),
      index: makeIndexArray(indices)
    };
  }

  function latheGeo(points, segments = 12, phiStart = 0, phiLength = Math.PI * 2) {
    segments = Math.floor(segments);
    phiLength = clamp(phiLength, 0, Math.PI * 2);
    const indices = [], vertices = [], uvs = [], initNormals = [], normals = [];
    const inverseSegments = 1.0 / segments;
    const vertex = new V3(), uv = new V2(), normal = new V3(), curNormal = new V3(), prevNormal = new V3();
    let dx = 0, dy = 0;
    for (let j = 0; j <= points.length - 1; j++) {
      switch (j) {
        case 0:
          dx = points[j + 1].x - points[j].x; dy = points[j + 1].y - points[j].y;
          normal.x = dy * 1.0; normal.y = -dx; normal.z = dy * 0.0;
          prevNormal.copy(normal); normal.normalize();
          initNormals.push(normal.x, normal.y, normal.z);
          break;
        case points.length - 1:
          prevNormal.normalize();
          initNormals.push(prevNormal.x, prevNormal.y, prevNormal.z);
          break;
        default:
          dx = points[j + 1].x - points[j].x; dy = points[j + 1].y - points[j].y;
          normal.x = dy * 1.0; normal.y = -dx; normal.z = dy * 0.0;
          curNormal.copy(normal);
          normal.x += prevNormal.x; normal.y += prevNormal.y; normal.z += prevNormal.z;
          normal.normalize();
          initNormals.push(normal.x, normal.y, normal.z);
          prevNormal.copy(curNormal);
      }
    }
    for (let i = 0; i <= segments; i++) {
      const phi = phiStart + i * inverseSegments * phiLength, sin = Math.sin(phi), cos = Math.cos(phi);
      for (let j = 0; j <= points.length - 1; j++) {
        vertex.x = points[j].x * sin; vertex.y = points[j].y; vertex.z = points[j].x * cos;
        vertices.push(vertex.x, vertex.y, vertex.z);
        uv.x = i / segments; uv.y = j / (points.length - 1);
        uvs.push(uv.x, uv.y);
        const x = initNormals[3 * j + 0] * sin, y = initNormals[3 * j + 1], z = initNormals[3 * j + 0] * cos;
        normals.push(x, y, z);
      }
    }
    for (let i = 0; i < segments; i++) {
      for (let j = 0; j < points.length - 1; j++) {
        const base = j + i * points.length, a = base, b = base + points.length, c = base + points.length + 1, d = base + 1;
        indices.push(a, b, d); indices.push(c, d, b);
      }
    }
    return {
      position: new Float32Array(vertices),
      normal: new Float32Array(normals),
      uv: new Float32Array(uvs),
      index: makeIndexArray(indices)
    };
  }

  function torusGeo(radius = 1, tube = 0.4, radialSegments = 12, tubularSegments = 48, arc = Math.PI * 2, thetaStart = 0, thetaLength = Math.PI * 2) {
    radialSegments = Math.floor(radialSegments);
    tubularSegments = Math.floor(tubularSegments);
    const indices = [], vertices = [], normals = [], uvs = [];
    const center = new V3(), vertex = new V3(), normal = new V3();
    for (let j = 0; j <= radialSegments; j++) {
      const v = thetaStart + (j / radialSegments) * thetaLength;
      for (let i = 0; i <= tubularSegments; i++) {
        const u = i / tubularSegments * arc;
        vertex.x = (radius + tube * Math.cos(v)) * Math.cos(u);
        vertex.y = (radius + tube * Math.cos(v)) * Math.sin(u);
        vertex.z = tube * Math.sin(v);
        vertices.push(vertex.x, vertex.y, vertex.z);
        center.x = radius * Math.cos(u); center.y = radius * Math.sin(u);
        normal.subVectors(vertex, center).normalize();
        normals.push(normal.x, normal.y, normal.z);
        uvs.push(i / tubularSegments, j / radialSegments);
      }
    }
    for (let j = 1; j <= radialSegments; j++) {
      for (let i = 1; i <= tubularSegments; i++) {
        const a = (tubularSegments + 1) * j + i - 1, b = (tubularSegments + 1) * (j - 1) + i - 1, c = (tubularSegments + 1) * (j - 1) + i, d = (tubularSegments + 1) * j + i;
        indices.push(a, b, d); indices.push(b, c, d);
      }
    }
    return {
      position: new Float32Array(vertices),
      normal: new Float32Array(normals),
      uv: new Float32Array(uvs),
      index: makeIndexArray(indices)
    };
  }

  function cylinderGeo(radiusTop = 1, radiusBottom = 1, height = 1, radialSegments = 32, heightSegments = 1, openEnded = false, thetaStart = 0, thetaLength = Math.PI * 2) {
    radialSegments = Math.floor(radialSegments);
    heightSegments = Math.floor(heightSegments);
    const indices = [], vertices = [], normals = [], uvs = [], groups = [];
    let index = 0, groupStart = 0;
    const indexArray = [], halfHeight = height / 2;

    {
      const normal = new V3(), vertex = new V3();
      let groupCount = 0;
      const slope = (radiusBottom - radiusTop) / height;
      for (let y = 0; y <= heightSegments; y++) {
        const indexRow = [], v = y / heightSegments, radius = v * (radiusBottom - radiusTop) + radiusTop;
        for (let x = 0; x <= radialSegments; x++) {
          const u = x / radialSegments, theta = u * thetaLength + thetaStart, sinTheta = Math.sin(theta), cosTheta = Math.cos(theta);
          vertex.x = radius * sinTheta; vertex.y = -v * height + halfHeight; vertex.z = radius * cosTheta;
          vertices.push(vertex.x, vertex.y, vertex.z);
          normal.set(sinTheta, slope, cosTheta).normalize();
          normals.push(normal.x, normal.y, normal.z);
          uvs.push(u, 1 - v);
          indexRow.push(index++);
        }
        indexArray.push(indexRow);
      }
      for (let x = 0; x < radialSegments; x++) {
        for (let y = 0; y < heightSegments; y++) {
          const a = indexArray[y][x], b = indexArray[y + 1][x], c = indexArray[y + 1][x + 1], d = indexArray[y][x + 1];
          if (radiusTop > 0 || y !== 0) { indices.push(a, b, d); groupCount += 3; }
          if (radiusBottom > 0 || y !== heightSegments - 1) { indices.push(b, c, d); groupCount += 3; }
        }
      }
      groups.push({ start: groupStart, count: groupCount, materialIndex: 0 });
      groupStart += groupCount;
    }

    function generateCap(top) {
      const centerIndexStart = index, uv = new V2(), vertex = new V3();
      let groupCount = 0;
      const radius = top === true ? radiusTop : radiusBottom, sign = top === true ? 1 : -1;
      for (let x = 1; x <= radialSegments; x++) {
        vertices.push(0, halfHeight * sign, 0);
        normals.push(0, sign, 0);
        uvs.push(0.5, 0.5);
        index++;
      }
      const centerIndexEnd = index;
      for (let x = 0; x <= radialSegments; x++) {
        const u = x / radialSegments, theta = u * thetaLength + thetaStart, cosTheta = Math.cos(theta), sinTheta = Math.sin(theta);
        vertex.x = radius * sinTheta; vertex.y = halfHeight * sign; vertex.z = radius * cosTheta;
        vertices.push(vertex.x, vertex.y, vertex.z);
        normals.push(0, sign, 0);
        uv.x = cosTheta * 0.5 + 0.5; uv.y = sinTheta * 0.5 * sign + 0.5;
        uvs.push(uv.x, uv.y);
        index++;
      }
      for (let x = 0; x < radialSegments; x++) {
        const c = centerIndexStart + x, i = centerIndexEnd + x;
        if (top === true) indices.push(i, i + 1, c);
        else indices.push(i + 1, i, c);
        groupCount += 3;
      }
      groups.push({ start: groupStart, count: groupCount, materialIndex: top === true ? 1 : 2 });
      groupStart += groupCount;
    }

    if (openEnded === false) {
      if (radiusTop > 0) generateCap(true);
      if (radiusBottom > 0) generateCap(false);
    }
    return {
      position: new Float32Array(vertices),
      normal: new Float32Array(normals),
      uv: new Float32Array(uvs),
      index: makeIndexArray(indices),
      groups
    };
  }

  function capsuleGeo(radius = 1, height = 1, capSegments = 4, radialSegments = 8, heightSegments = 1) {
    height = Math.max(0, height);
    capSegments = Math.max(1, Math.floor(capSegments));
    radialSegments = Math.max(3, Math.floor(radialSegments));
    heightSegments = Math.max(1, Math.floor(heightSegments));
    const indices = [], vertices = [], normals = [], uvs = [];
    const halfHeight = height / 2, capArcLength = (Math.PI / 2) * radius, cylinderPartLength = height, totalArcLength = 2 * capArcLength + cylinderPartLength;
    const numVerticalSegments = capSegments * 2 + heightSegments, verticesPerRow = radialSegments + 1;
    const normal = new V3(), vertex = new V3();
    for (let iy = 0; iy <= numVerticalSegments; iy++) {
      let currentArcLength = 0, profileY = 0, profileRadius = 0, normalYComponent = 0;
      if (iy <= capSegments) {
        const segmentProgress = iy / capSegments, angle = (segmentProgress * Math.PI) / 2;
        profileY = -halfHeight - radius * Math.cos(angle);
        profileRadius = radius * Math.sin(angle);
        normalYComponent = -radius * Math.cos(angle);
        currentArcLength = segmentProgress * capArcLength;
      } else if (iy <= capSegments + heightSegments) {
        const segmentProgress = (iy - capSegments) / heightSegments;
        profileY = -halfHeight + segmentProgress * height;
        profileRadius = radius;
        normalYComponent = 0;
        currentArcLength = capArcLength + segmentProgress * cylinderPartLength;
      } else {
        const segmentProgress = (iy - capSegments - heightSegments) / capSegments, angle = (segmentProgress * Math.PI) / 2;
        profileY = halfHeight + radius * Math.sin(angle);
        profileRadius = radius * Math.cos(angle);
        normalYComponent = radius * Math.sin(angle);
        currentArcLength = capArcLength + cylinderPartLength + segmentProgress * capArcLength;
      }
      const v = Math.max(0, Math.min(1, currentArcLength / totalArcLength));
      let uOffset = 0;
      if (iy === 0) uOffset = 0.5 / radialSegments;
      else if (iy === numVerticalSegments) uOffset = -0.5 / radialSegments;
      for (let ix = 0; ix <= radialSegments; ix++) {
        const u = ix / radialSegments, theta = u * Math.PI * 2, sinTheta = Math.sin(theta), cosTheta = Math.cos(theta);
        vertex.x = -profileRadius * cosTheta; vertex.y = profileY; vertex.z = profileRadius * sinTheta;
        vertices.push(vertex.x, vertex.y, vertex.z);
        normal.set(-profileRadius * cosTheta, normalYComponent, profileRadius * sinTheta).normalize();
        normals.push(normal.x, normal.y, normal.z);
        uvs.push(u + uOffset, v);
      }
      if (iy > 0) {
        const prevIndexRow = (iy - 1) * verticesPerRow;
        for (let ix = 0; ix < radialSegments; ix++) {
          const i1 = prevIndexRow + ix, i2 = prevIndexRow + ix + 1, i3 = iy * verticesPerRow + ix, i4 = iy * verticesPerRow + ix + 1;
          indices.push(i1, i2, i3); indices.push(i2, i4, i3);
        }
      }
    }
    return {
      position: new Float32Array(vertices),
      normal: new Float32Array(normals),
      uv: new Float32Array(uvs),
      index: makeIndexArray(indices)
    };
  }

  function roundedBoxGeo(width = 1, height = 1, depth = 1, segments = 2, radius = 0.1) {
    const totalSegments = segments * 2 + 1;
    radius = Math.min(width / 2, height / 2, depth / 2, radius);
    const indices = [], vertices = [], normals = [], uvs = [], groups = [];
    let numberOfVertices = 0, groupStart = 0;
    function buildPlane(u, v, w, udir, vdir, pw, ph, pd, gridX, gridY, materialIndex) {
      const segmentWidth = pw / gridX, segmentHeight = ph / gridY, widthHalf = pw / 2, heightHalf = ph / 2, depthHalf = pd / 2;
      const gridX1 = gridX + 1, gridY1 = gridY + 1;
      let vertexCounter = 0, groupCount = 0;
      const vector = new V3();
      for (let iy = 0; iy < gridY1; iy++) {
        const y = iy * segmentHeight - heightHalf;
        for (let ix = 0; ix < gridX1; ix++) {
          const x = ix * segmentWidth - widthHalf;
          vector[u] = x * udir; vector[v] = y * vdir; vector[w] = depthHalf;
          vertices.push(vector.x, vector.y, vector.z);
          vector[u] = 0; vector[v] = 0; vector[w] = pd > 0 ? 1 : -1;
          normals.push(vector.x, vector.y, vector.z);
          uvs.push(ix / gridX, 1 - iy / gridY);
          vertexCounter += 1;
        }
      }
      for (let iy = 0; iy < gridY; iy++) {
        for (let ix = 0; ix < gridX; ix++) {
          const a = numberOfVertices + ix + gridX1 * iy, b = numberOfVertices + ix + gridX1 * (iy + 1), c = numberOfVertices + (ix + 1) + gridX1 * (iy + 1), d = numberOfVertices + (ix + 1) + gridX1 * iy;
          indices.push(a, b, d); indices.push(b, c, d);
          groupCount += 6;
        }
      }
      groups.push({ start: groupStart, count: groupCount, materialIndex });
      groupStart += groupCount;
      numberOfVertices += vertexCounter;
    }
    buildPlane('z', 'y', 'x', -1, -1, 1, 1, 1, totalSegments, totalSegments, 0);
    buildPlane('z', 'y', 'x', 1, -1, 1, 1, -1, totalSegments, totalSegments, 1);
    buildPlane('x', 'z', 'y', 1, 1, 1, 1, 1, totalSegments, totalSegments, 2);
    buildPlane('x', 'z', 'y', 1, -1, 1, 1, -1, totalSegments, totalSegments, 3);
    buildPlane('x', 'y', 'z', 1, -1, 1, 1, 1, totalSegments, totalSegments, 4);
    buildPlane('x', 'y', 'z', -1, -1, 1, 1, -1, totalSegments, totalSegments, 5);

    const posSrc = new Float32Array(vertices), norSrc = new Float32Array(normals), uvSrc = new Float32Array(uvs), idxArr = makeIndexArray(indices);
    const positions = new Float32Array(idxArr.length * 3), norms = new Float32Array(idxArr.length * 3), uvOut = new Float32Array(idxArr.length * 2);
    for (let i = 0; i < idxArr.length; i++) {
      const k = idxArr[i];
      positions[i * 3] = posSrc[k * 3]; positions[i * 3 + 1] = posSrc[k * 3 + 1]; positions[i * 3 + 2] = posSrc[k * 3 + 2];
      norms[i * 3] = norSrc[k * 3]; norms[i * 3 + 1] = norSrc[k * 3 + 1]; norms[i * 3 + 2] = norSrc[k * 3 + 2];
      uvOut[i * 2] = uvSrc[k * 2]; uvOut[i * 2 + 1] = uvSrc[k * 2 + 1];
    }

    const _tempNormal = new V3();
    function getUv(faceDirVector, normal, uvAxis, projectionAxis, r, sideLength) {
      const totArcLength = 2 * Math.PI * r / 4, centerLength = Math.max(sideLength - 2 * r, 0), halfArc = Math.PI / 4;
      _tempNormal.copy(normal); _tempNormal[projectionAxis] = 0; _tempNormal.normalize();
      const arcUvRatio = 0.5 * totArcLength / (totArcLength + centerLength);
      const arcAngleRatio = 1.0 - (_tempNormal.angleTo(faceDirVector) / halfArc);
      if (Math.sign(_tempNormal[uvAxis]) === 1) return arcAngleRatio * arcUvRatio;
      const lenUv = centerLength / (totArcLength + centerLength);
      return lenUv + arcUvRatio + arcUvRatio * (1.0 - arcAngleRatio);
    }

    const position = new V3(), normal = new V3(), box = new V3(width, height, depth).divideScalar(2).subScalar(radius);
    const faceTris = positions.length / 6, faceDirVector = new V3(), halfSegmentSize = 0.5 / totalSegments;
    for (let i = 0, j = 0; i < positions.length; i += 3, j += 2) {
      position.fromArray(positions, i);
      normal.copy(position);
      normal.x -= Math.sign(normal.x) * halfSegmentSize;
      normal.y -= Math.sign(normal.y) * halfSegmentSize;
      normal.z -= Math.sign(normal.z) * halfSegmentSize;
      normal.normalize();
      positions[i] = box.x * Math.sign(position.x) + normal.x * radius;
      positions[i + 1] = box.y * Math.sign(position.y) + normal.y * radius;
      positions[i + 2] = box.z * Math.sign(position.z) + normal.z * radius;
      norms[i] = normal.x; norms[i + 1] = normal.y; norms[i + 2] = normal.z;
      const side = Math.floor(i / faceTris);
      switch (side) {
        case 0:
          faceDirVector.set(1, 0, 0);
          uvOut[j] = getUv(faceDirVector, normal, 'z', 'y', radius, depth);
          uvOut[j + 1] = 1.0 - getUv(faceDirVector, normal, 'y', 'z', radius, height);
          break;
        case 1:
          faceDirVector.set(-1, 0, 0);
          uvOut[j] = 1.0 - getUv(faceDirVector, normal, 'z', 'y', radius, depth);
          uvOut[j + 1] = 1.0 - getUv(faceDirVector, normal, 'y', 'z', radius, height);
          break;
        case 2:
          faceDirVector.set(0, 1, 0);
          uvOut[j] = 1.0 - getUv(faceDirVector, normal, 'x', 'z', radius, width);
          uvOut[j + 1] = getUv(faceDirVector, normal, 'z', 'x', radius, depth);
          break;
        case 3:
          faceDirVector.set(0, -1, 0);
          uvOut[j] = 1.0 - getUv(faceDirVector, normal, 'x', 'z', radius, width);
          uvOut[j + 1] = 1.0 - getUv(faceDirVector, normal, 'z', 'x', radius, depth);
          break;
        case 4:
          faceDirVector.set(0, 0, 1);
          uvOut[j] = 1.0 - getUv(faceDirVector, normal, 'x', 'y', radius, width);
          uvOut[j + 1] = 1.0 - getUv(faceDirVector, normal, 'y', 'x', radius, height);
          break;
        case 5:
          faceDirVector.set(0, 0, -1);
          uvOut[j] = getUv(faceDirVector, normal, 'x', 'y', radius, width);
          uvOut[j + 1] = 1.0 - getUv(faceDirVector, normal, 'y', 'x', radius, height);
          break;
      }
    }
    return { position: positions, normal: norms, uv: uvOut, groups };
  }

  function circleGeo(radius = 1, segments = 32, thetaStart = 0, thetaLength = Math.PI * 2) {
    segments = Math.max(3, segments);
    const indices = [], vertices = [0, 0, 0], normals = [0, 0, 1], uvs = [0.5, 0.5];
    const vertex = new V3(), uv = new V2();
    for (let s = 0, i = 3; s <= segments; s++, i += 3) {
      const segment = thetaStart + s / segments * thetaLength;
      vertex.x = radius * Math.cos(segment); vertex.y = radius * Math.sin(segment);
      vertices.push(vertex.x, vertex.y, vertex.z);
      normals.push(0, 0, 1);
      uv.x = (vertices[i] / radius + 1) / 2; uv.y = (vertices[i + 1] / radius + 1) / 2;
      uvs.push(uv.x, uv.y);
    }
    for (let i = 1; i <= segments; i++) indices.push(i, i + 1, 0);
    return {
      position: new Float32Array(vertices),
      normal: new Float32Array(normals),
      uv: new Float32Array(uvs),
      index: makeIndexArray(indices)
    };
  }

  function planeGeo(width = 1, height = 1, widthSegments = 1, heightSegments = 1) {
    const width_half = width / 2, height_half = height / 2, gridX = Math.floor(widthSegments), gridY = Math.floor(heightSegments), gridX1 = gridX + 1, gridY1 = gridY + 1;
    const segment_width = width / gridX, segment_height = height / gridY;
    const indices = [], vertices = [], normals = [], uvs = [];
    for (let iy = 0; iy < gridY1; iy++) {
      const y = iy * segment_height - height_half;
      for (let ix = 0; ix < gridX1; ix++) {
        const x = ix * segment_width - width_half;
        vertices.push(x, -y, 0);
        normals.push(0, 0, 1);
        uvs.push(ix / gridX, 1 - iy / gridY);
      }
    }
    for (let iy = 0; iy < gridY; iy++) {
      for (let ix = 0; ix < gridX; ix++) {
        const a = ix + gridX1 * iy, b = ix + gridX1 * (iy + 1), c = (ix + 1) + gridX1 * (iy + 1), d = (ix + 1) + gridX1 * iy;
        indices.push(a, b, d); indices.push(b, c, d);
      }
    }
    return {
      position: new Float32Array(vertices),
      normal: new Float32Array(normals),
      uv: new Float32Array(uvs),
      index: makeIndexArray(indices)
    };
  }

  const BOWL_B64 = 'AQDPz87Ny8rJycjHxsXExMPCwsHAwL++vr28vLu6urm4uLe2trW0tLOysrGwsK+urq2srKuqqKempqWkgYB/f359fXx7enl4eHd2c3JxcXBvb25tbWxra2ppaWhnVlVUVFNSUlFQUE9OTk1MTEtKSUhHR0ZFRENCQkFAQD8+Pj08PDs6Ojk4ODc2NjU0NDMyIiEgIB8eHh0cHBsaGhkYGBcWFBMSERAPDw4NDQwLCwoJCQgHBwYFBQQDAwIBAc/NzMvJx8bExMLAwL68vLq4uLa0sK6sqaimf317eHZ1c3Fvb21ra2lnV1ZUVFJQUE5MTEpJSUdFREJAPjw6Ojg2NjQyIyIgIB4cHBoYFBIREQ8NCwkHBwUDAwHNzMnHx8TAwLy4uLSysKyqf3t6eHV0dHNvb2tnWFdUVFBMTElFREA+Pjo2NjIxJCMgIBwYEQ0LCwcDA83MzMfAwLiysrCqf3p4eHRvb2dmWVhUVExFRD42NjEwJSQgIBgWEQsDA8zAwLKqeG9mWllUVEVERDYwJiUgIBYVFBEDA8Cqf3hmW1pUVEQwJyYgIBUUFAOqgX9mXFtUVDAvKCcgIBSqgoFmXVxUVC8uKSggIKqpgmZlXl1UVC4tKikgIKmmgmVkX15UVC0sKyogIKakgmRjYF9UVCwrIKSjgmNiYWBUIKOig4JiYmFUIKKhg2JUKyChhINUK6GghFQrK6CfhYQrK5+ehoUrK56dh4YrK52ciIcrK5ybiYgrK5uaiokrK5qZi4orK5mYjIsrK5iXjYwrK5eWjo0rK5aVj44rK5WUkI8rK5STkZArK5OSkpEr';
  const STEM_B64 = 'AQCbiomIiIeGhoWEhIOCgoGAgH9+fn18enl4dXRzcnFwcG9ubm1sbGtqamloaGdmTUxLS0pJSUhHRURDQ0JBQD8+Pj08PDs6Ojk4ODc2NjU0NDMyMC8uLi0sLCsqKikoJyYlJCMiIiEgIB8eHh0cHBsaGhkYGBcWFRQTEA8ODg0MDAsKCgkICAcGBgUEBAMCAgGbi4qIiIaEhIKAfnx7enh3dnVzcnBubmxqamhmSUdGRkVDQUA+Pjw6Ojg2NjQyLiwqKCclJCIgIB4cHBoYFRMSERAODgwKCggGBgQCApuajIuIiISAfnt6end2dnNycm5qamZlSUZDQT46OjYyLiooKCUkJCAcHBgWFRIRDgoGBgKajYyIiIB+dnJqamVkSUNBQToyKCQcHBYVFREODgaajo2IiH56enZqamRjSUEyLigcHBUODpqZj46IiHpqamNiS0kyMC4cHA6ZkI+IiGpiTUsyMTAcHJmYkZCIiGJhTk0yMjEcHJiXkpGIiGFgTjIcHJeWk5KIiGBfT04cHJaVlJOIiF9eUE8cHJWUlIheUVAclF5dUlEclF1cU1IclFxbVFMclFtaVByUlFpZVVSUlFlYVlWUlFhXV1aU';

  function decodeB64Faces(b64) {
    const bin = typeof atob === 'function' ? atob(b64) : Buffer.from(b64, 'base64').toString('binary');
    const faces = [];
    for (let i = 0; i < bin.length; i += 3) faces.push([bin.charCodeAt(i), bin.charCodeAt(i + 1), bin.charCodeAt(i + 2)]);
    return faces;
  }

  function triangulateCW(contour) {
    const idx = Array.from({ length: contour.length }, (_, i) => i);
    const faces = [];
    const cross = (a, b, c) => (b.x - a.x) * (c.y - a.y) - (b.y - a.y) * (c.x - a.x);
    let guard = idx.length * 3;
    while (idx.length > 3 && guard-- > 0) {
      let clipped = false;
      for (const tol of [-1e-11, 1e-12]) {
        for (let k = 0; k < idx.length; k++) {
          const i0 = idx[(k - 1 + idx.length) % idx.length], i1 = idx[k], i2 = idx[(k + 1) % idx.length];
          const a = contour[i0], b = contour[i1], c = contour[i2];
          if (cross(a, b, c) > tol) continue;
          let inside = false;
          for (let m = 0; m < idx.length; m++) {
            const im = idx[m];
            if (im === i0 || im === i1 || im === i2) continue;
            const p = contour[im];
            if (cross(a, b, p) <= 1e-12 && cross(b, c, p) <= 1e-12 && cross(c, a, p) <= 1e-12) { inside = true; break; }
          }
          if (!inside) {
            faces.push([i2, i1, i0]);
            idx.splice(k, 1);
            clipped = true;
            break;
          }
        }
        if (clipped) break;
      }
      if (!clipped) break;
    }
    if (idx.length === 3) faces.push([idx[2], idx[1], idx[0]]);
    return faces;
  }

  function buildLogoShapes(isLow = false) {
    const BOWL = [[47, 24], [87, 47.1], [87, 92], [50, 113.4], [50, 94.4], [71, 82.2], [71, 56.9], [30.5, 33.5]];
    const STEM = [[13, 69.4], [31, 59], [47, 68.2], [29, 78.6], [29, 125], [13, 115.8]];
    const CX = 50, CY = 74.5, K = 1 / 50.5, R = 1.8;
    const curveSegs = isLow ? 4 : 8, edgeSegs = isLow ? 5 : 18;
    const toShape = (pts, b64) => {
      const n = pts.length, dense = [], sub = (a, b, m) => { for (let k = 0; k < m; k++) { const t = k / m; dense.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]); } };
      const corners = pts.map((p, i) => {
        const a = pts[(i - 1 + n) % n], b = pts[(i + 1) % n];
        const ux = a[0] - p[0], uy = a[1] - p[1], ul = Math.hypot(ux, uy), vx = b[0] - p[0], vy = b[1] - p[1], vl = Math.hypot(vx, vy);
        const r = Math.min(R, ul * 0.3, vl * 0.3);
        return { p0: [p[0] + ux / ul * r, p[1] + uy / ul * r], c: p, p1: [p[0] + vx / vl * r, p[1] + vy / vl * r] };
      });
      for (let i = 0; i < n; i++) {
        const { p0, c, p1 } = corners[i], next = corners[(i + 1) % n];
        for (let k = 0; k <= curveSegs; k++) {
          const t = k / curveSegs, u = 1 - t;
          dense.push([u * u * p0[0] + 2 * u * t * c[0] + t * t * p1[0], u * u * p0[1] + 2 * u * t * c[1] + t * t * p1[1]]);
        }
        sub(p1, next.p0, edgeSegs);
      }
      const shapePts = [];
      let last = null;
      const pushPt = (x, y) => {
        const pt = new V2(x, y);
        if (last && last.equals(pt)) return;
        shapePts.push(pt);
        last = pt;
      };
      dense.forEach(([x, y]) => pushPt((x - CX) * K, (CY - y) * K));
      pushPt(shapePts[0].x, shapePts[0].y);
      return { pts: shapePts, faces: isLow ? null : decodeB64Faces(b64) };
    };
    return { bowl: toShape(BOWL, BOWL_B64), stem: toShape(STEM, STEM_B64) };
  }

  function extrudeGeo(shape, options) {
    const verticesArray = [], uvArray = [], groups = [], placeholder = [];
    const steps = 1, depth = options.depth, bevelEnabled = true, bevelThickness = options.bevelThickness, bevelSize = options.bevelSize, bevelOffset = 0, bevelSegments = options.bevelSegments ?? 10;
    let vertices = shape.pts.map(p => p.clone());
    let area = 0;
    for (let p = vertices.length - 1, q = 0; q < vertices.length; p = q++) area += vertices[p].x * vertices[q].y - vertices[q].x * vertices[p].y;
    if (area * 0.5 >= 0) vertices = vertices.reverse();
    const THRESHOLD_SQ = 1e-20;
    let prevPos = vertices[0];
    for (let i = 1; i <= vertices.length; i++) {
      const currentIndex = i % vertices.length, currentPos = vertices[currentIndex];
      const dx = currentPos.x - prevPos.x, dy = currentPos.y - prevPos.y, distSq = dx * dx + dy * dy;
      const scalingFactorSqrt = Math.max(Math.abs(currentPos.x), Math.abs(currentPos.y), Math.abs(prevPos.x), Math.abs(prevPos.y));
      if (distSq <= THRESHOLD_SQ * scalingFactorSqrt * scalingFactorSqrt) { vertices.splice(currentIndex, 1); i--; continue; }
      prevPos = currentPos;
    }
    const contour = vertices, vlen = vertices.length;
    const scalePt2 = (pt, vec, size) => pt.clone().addScaledVector(vec, size);
    function getBevelVec(inPt, inPrev, inNext) {
      let v_trans_x, v_trans_y, shrink_by;
      const v_prev_x = inPt.x - inPrev.x, v_prev_y = inPt.y - inPrev.y, v_next_x = inNext.x - inPt.x, v_next_y = inNext.y - inPt.y;
      const v_prev_lensq = v_prev_x * v_prev_x + v_prev_y * v_prev_y, collinear0 = v_prev_x * v_next_y - v_prev_y * v_next_x;
      if (Math.abs(collinear0) > Number.EPSILON) {
        const v_prev_len = Math.sqrt(v_prev_lensq), v_next_len = Math.sqrt(v_next_x * v_next_x + v_next_y * v_next_y);
        const ptPrevShift_x = inPrev.x - v_prev_y / v_prev_len, ptPrevShift_y = inPrev.y + v_prev_x / v_prev_len;
        const ptNextShift_x = inNext.x - v_next_y / v_next_len, ptNextShift_y = inNext.y + v_next_x / v_next_len;
        const sf = ((ptNextShift_x - ptPrevShift_x) * v_next_y - (ptNextShift_y - ptPrevShift_y) * v_next_x) / (v_prev_x * v_next_y - v_prev_y * v_next_x);
        v_trans_x = ptPrevShift_x + v_prev_x * sf - inPt.x;
        v_trans_y = ptPrevShift_y + v_prev_y * sf - inPt.y;
        const v_trans_lensq = v_trans_x * v_trans_x + v_trans_y * v_trans_y;
        if (v_trans_lensq <= 2) return new V2(v_trans_x, v_trans_y);
        shrink_by = Math.sqrt(v_trans_lensq / 2);
      } else {
        let direction_eq = false;
        if (v_prev_x > Number.EPSILON) { if (v_next_x > Number.EPSILON) direction_eq = true; }
        else if (v_prev_x < -Number.EPSILON) { if (v_next_x < -Number.EPSILON) direction_eq = true; }
        else if (Math.sign(v_prev_y) === Math.sign(v_next_y)) direction_eq = true;
        if (direction_eq) { v_trans_x = -v_prev_y; v_trans_y = v_prev_x; shrink_by = Math.sqrt(v_prev_lensq); }
        else { v_trans_x = v_prev_x; v_trans_y = v_prev_y; shrink_by = Math.sqrt(v_prev_lensq / 2); }
      }
      return new V2(v_trans_x / shrink_by, v_trans_y / shrink_by);
    }

    const contourMovements = [];
    for (let i = 0, il = contour.length, j = il - 1, k = i + 1; i < il; i++, j++, k++) {
      if (j === il) j = 0; if (k === il) k = 0;
      contourMovements[i] = getBevelVec(contour[i], contour[j], contour[k]);
    }
    const verticesMovements = contourMovements.concat();
    const v = (x, y, z) => { placeholder.push(x, y, z); };
    for (let b = 0; b < bevelSegments; b++) {
      const t = b / bevelSegments, z = bevelThickness * Math.cos(t * Math.PI / 2), bs = bevelSize * Math.sin(t * Math.PI / 2) + bevelOffset;
      for (let i = 0, il = contour.length; i < il; i++) {
        const vert = scalePt2(contour[i], contourMovements[i], bs);
        v(vert.x, vert.y, -z);
      }
    }
    const faces = shape.faces || triangulateCW(contour), flen = faces.length, bs = bevelSize + bevelOffset;
    for (let i = 0; i < vlen; i++) {
      const vert = bevelEnabled ? scalePt2(vertices[i], verticesMovements[i], bs) : vertices[i];
      v(vert.x, vert.y, 0);
    }
    for (let s = 1; s <= steps; s++) {
      for (let i = 0; i < vlen; i++) {
        const vert = bevelEnabled ? scalePt2(vertices[i], verticesMovements[i], bs) : vertices[i];
        v(vert.x, vert.y, depth / steps * s);
      }
    }
    for (let b = bevelSegments - 1; b >= 0; b--) {
      const t = b / bevelSegments, z = bevelThickness * Math.cos(t * Math.PI / 2), bs2 = bevelSize * Math.sin(t * Math.PI / 2) + bevelOffset;
      for (let i = 0, il = contour.length; i < il; i++) {
        const vert = scalePt2(contour[i], contourMovements[i], bs2);
        v(vert.x, vert.y, depth + z);
      }
    }
    const addVertex = index => { verticesArray.push(placeholder[index * 3], placeholder[index * 3 + 1], placeholder[index * 3 + 2]); };
    const addUV = vector2 => { uvArray.push(vector2.x, vector2.y); };
    function f3(a, b, c) {
      addVertex(a); addVertex(b); addVertex(c);
      const nextIndex = verticesArray.length / 3;
      const indexA = nextIndex - 3, indexB = nextIndex - 2, indexC = nextIndex - 1;
      addUV(new V2(verticesArray[indexA * 3], verticesArray[indexA * 3 + 1]));
      addUV(new V2(verticesArray[indexB * 3], verticesArray[indexB * 3 + 1]));
      addUV(new V2(verticesArray[indexC * 3], verticesArray[indexC * 3 + 1]));
    }
    function f4(a, b, c, d) {
      addVertex(a); addVertex(b); addVertex(d);
      addVertex(b); addVertex(c); addVertex(d);
      const nextIndex = verticesArray.length / 3;
      const indexA = nextIndex - 6, indexB = nextIndex - 3, indexC = nextIndex - 2, indexD = nextIndex - 1;
      const a_x = verticesArray[indexA * 3], a_y = verticesArray[indexA * 3 + 1], a_z = verticesArray[indexA * 3 + 2];
      const b_x = verticesArray[indexB * 3], b_y = verticesArray[indexB * 3 + 1], b_z = verticesArray[indexB * 3 + 2];
      const c_x = verticesArray[indexC * 3], c_y = verticesArray[indexC * 3 + 1], c_z = verticesArray[indexC * 3 + 2];
      const d_x = verticesArray[indexD * 3], d_y = verticesArray[indexD * 3 + 1], d_z = verticesArray[indexD * 3 + 2];
      const uvs = Math.abs(a_y - b_y) < Math.abs(a_x - b_x)
        ? [new V2(a_x, 1 - a_z), new V2(b_x, 1 - b_z), new V2(c_x, 1 - c_z), new V2(d_x, 1 - d_z)]
        : [new V2(a_y, 1 - a_z), new V2(b_y, 1 - b_z), new V2(c_y, 1 - c_z), new V2(d_y, 1 - d_z)];
      addUV(uvs[0]); addUV(uvs[1]); addUV(uvs[3]);
      addUV(uvs[1]); addUV(uvs[2]); addUV(uvs[3]);
    }
    {
      const start = verticesArray.length / 3;
      let layer = 0, offset = vlen * layer;
      for (let i = 0; i < flen; i++) { const face = faces[i]; f3(face[2] + offset, face[1] + offset, face[0] + offset); }
      layer = steps + bevelSegments * 2; offset = vlen * layer;
      for (let i = 0; i < flen; i++) { const face = faces[i]; f3(face[0] + offset, face[1] + offset, face[2] + offset); }
      groups.push({ start, count: verticesArray.length / 3 - start, materialIndex: 0 });
    }
    {
      const start = verticesArray.length / 3;
      let i = contour.length;
      while (--i >= 0) {
        const j = i;
        let k = i - 1; if (k < 0) k = contour.length - 1;
        for (let s = 0, sl = steps + bevelSegments * 2; s < sl; s++) {
          const slen1 = vlen * s, slen2 = vlen * (s + 1);
          f4(j + slen1, k + slen1, k + slen2, j + slen2);
        }
      }
      groups.push({ start, count: verticesArray.length / 3 - start, materialIndex: 1 });
    }
    const posArr = new Float32Array(verticesArray), uvArr = new Float32Array(uvArray), norArr = new Float32Array(posArr.length);
    const pA = new V3(), pB = new V3(), pC = new V3(), cb = new V3(), ab = new V3();
    for (let i = 0, il = posArr.length; i < il; i += 9) {
      pA.fromArray(posArr, i); pB.fromArray(posArr, i + 3); pC.fromArray(posArr, i + 6);
      cb.subVectors(pC, pB); ab.subVectors(pA, pB); cb.cross(ab);
      norArr[i] = cb.x; norArr[i + 1] = cb.y; norArr[i + 2] = cb.z;
      norArr[i + 3] = cb.x; norArr[i + 4] = cb.y; norArr[i + 5] = cb.z;
      norArr[i + 6] = cb.x; norArr[i + 7] = cb.y; norArr[i + 8] = cb.z;
    }
    for (let i = 0, il = norArr.length; i < il; i += 3) {
      pA.fromArray(norArr, i).normalize();
      norArr[i] = pA.x; norArr[i + 1] = pA.y; norArr[i + 2] = pA.z;
    }
    return { position: posArr, normal: norArr, uv: uvArr, groups };
  }

  const normalScratch = Array.from({ length: 7 }, () => new V3());
  function mapWithNormal(fn, n, p, nn) {
    fn(n, p);
    const [t1, t2, q, av, bv, cv, dv] = normalScratch;
    t1.set(0, 1, 0); if (Math.abs(n.y) > 0.9) t1.set(1, 0, 0);
    t1.cross(n).normalize(); t2.crossVectors(n, t1); const e = 1e-3;
    const a = fn(q.copy(n).addScaledVector(t1, e).normalize(), av);
    const b = fn(q.copy(n).addScaledVector(t1, -e).normalize(), bv);
    const c = fn(q.copy(n).addScaledVector(t2, e).normalize(), cv);
    const d = fn(q.copy(n).addScaledVector(t2, -e).normalize(), dv);
    nn.crossVectors(a.sub(b), c.sub(d)).normalize();
    if (nn.dot(n) < 0) nn.negate();
    return p;
  }

  function deformSphere(geo, fn, withSDir = true) {
    const pos = geo.position, nor = geo.normal, count = pos.length / 3, sDir = withSDir ? new Float32Array(count * 3) : null;
    const n = new V3(), p = new V3(), nn = new V3();
    for (let i = 0; i < count; i++) {
      const k = i * 3;
      n.set(pos[k], pos[k + 1], pos[k + 2]).normalize();
      if (sDir) { sDir[k] = n.x; sDir[k + 1] = n.y; sDir[k + 2] = n.z; }
      mapWithNormal(fn, n, p, nn);
      pos[k] = p.x; pos[k + 1] = p.y; pos[k + 2] = p.z;
      nor[k] = nn.x; nor[k + 1] = nn.y; nor[k + 2] = nn.z;
    }
    if (sDir) geo.sDir = sDir;
    computeBounds(geo);
    return geo;
  }

  const superMap = (a, b, c, p) => (n, o) => {
    const r = Math.pow(Math.abs(n.x) ** p + Math.abs(n.y) ** p + Math.abs(n.z) ** p, -1 / p);
    return o.set(a * n.x * r, b * n.y * r, c * n.z * r);
  };
  const superGeo = (a, b, c, p, ws = 48, hs = 32, withSDir = true) => deformSphere(sphereGeo(1, ws, hs), superMap(a, b, c, p), withSDir);

  function catmullRom(t, p0, p1, p2, p3) {
    const v0 = (p2 - p0) * 0.5, v1 = (p3 - p1) * 0.5, t2 = t * t, t3 = t * t2;
    return (2 * p1 - 2 * p2 + v0 + v1) * t3 + (-3 * p1 + 3 * p2 - 2 * v0 - v1) * t2 + v0 * t + p1;
  }
  function smoothProfile(points, divisions = 64) {
    const out = [];
    for (let d = 0; d <= divisions; d++) {
      const t = d / divisions, p = (points.length - 1) * t, intPoint = Math.floor(p), weight = p - intPoint;
      const p0 = points[intPoint === 0 ? intPoint : intPoint - 1];
      const p1 = points[intPoint];
      const p2 = points[intPoint > points.length - 2 ? points.length - 1 : intPoint + 1];
      const p3 = points[intPoint > points.length - 3 ? points.length - 1 : intPoint + 2];
      out.push(new V2(catmullRom(weight, p0.x, p1.x, p2.x, p3.x), catmullRom(weight, p0.y, p1.y, p2.y, p3.y)));
    }
    return out;
  }

  function lozenge(r0, r1, h, q = 4.2, seg = 72, latheSeg = 112) {
    const pts = [], qe = Math.min(q, 4.5);
    for (let i = seg; i >= 0; i--) {
      const t = 0.5 - 0.5 * Math.cos(Math.PI * i / seg), env = Math.pow(Math.max(0, 1 - Math.abs(2 * t - 1) ** qe), 1 / qe);
      pts.push(new V2(Math.max(1e-4, (r0 + (r1 - r0) * t) * env), -h * t));
    }
    return latheGeo(pts, latheSeg);
  }

  function hashI(x, y, s) { let h = Math.imul(x, 73856093) ^ Math.imul(y, 19349663) ^ Math.imul(s, 83492791); h = Math.imul(h ^ (h >>> 13), 1274126177); h ^= h >>> 16; return (h >>> 0) / 4294967296; }
  function fbm(N, fx, fy, oct, seed) {
    const out = new Float32Array(N * N); let amp = 1, tot = 0;
    for (let o = 0; o < oct; o++) {
      const gx = fx << o, gy = fy << o;
      for (let y = 0; y < N; y++) {
        const v = y / N * gy, j = Math.floor(v), ty = v - j, sy = ty * ty * (3 - 2 * ty), j1 = (j + 1) % gy;
        for (let x = 0; x < N; x++) {
          const u = x / N * gx, i = Math.floor(u), tx = u - i, sx = tx * tx * (3 - 2 * tx), i1 = (i + 1) % gx;
          const a = hashI(i, j, seed + o), b = hashI(i1, j, seed + o), c = hashI(i, j1, seed + o), d = hashI(i1, j1, seed + o);
          const top = a + (b - a) * sx, bot = c + (d - c) * sx; out[y * N + x] += amp * (top + (bot - top) * sy);
        }
      }
      tot += amp; amp *= 0.5;
    }
    for (let k = 0; k < out.length; k++) out[k] /= tot;
    return out;
  }

  function normalTexPixels(h, N, strength) {
    const d = new Uint8Array(N * N * 4);
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
      const dx = h[y * N + (x + 1) % N] - h[y * N + (x - 1 + N) % N], dy = h[((y + 1) % N) * N + x] - h[((y - 1 + N) % N) * N + x];
      const nx = -dx * strength, ny = -dy * strength, l = Math.hypot(nx, ny, 1), i = (y * N + x) * 4;
      d[i] = (nx / l * 0.5 + 0.5) * 255; d[i + 1] = (ny / l * 0.5 + 0.5) * 255; d[i + 2] = (1 / l * 0.5 + 0.5) * 255; d[i + 3] = 255;
    }
    return d;
  }

  function grayTexPixels(h, N, lo, hi) {
    const d = new Uint8Array(N * N * 4);
    for (let k = 0; k < N * N; k++) {
      const v = (lo + (hi - lo) * h[k]) * 255;
      d[k * 4] = d[k * 4 + 1] = d[k * 4 + 2] = v;
      d[k * 4 + 3] = 255;
    }
    return d;
  }

  function headMap(n, o) {
    const p = HD.p, r = Math.pow(Math.abs(n.x) ** p + Math.abs(n.y) ** p + Math.abs(n.z) ** p, -1 / p);
    o.set(HD.a * n.x * r, HD.b * n.y * r, HD.c * n.z * r);
    if (n.y > 0) o.y += HD.bump * smooth(0.72, 0.05, Math.hypot(n.x * 0.9, n.z * 1.1));
    return o;
  }
  function headZ(x, y) { const p = HD.p; return HD.c * Math.pow(Math.max(0, 1 - Math.abs(x / HD.a) ** p - Math.abs(y / HD.b) ** p), 1 / p); }
  function headSurf(x, y, off, p, n) {
    const z = headZ(x, y), e = 1e-3, dzx = (headZ(x + e, y) - headZ(x - e, y)) / (2 * e), dzy = (headZ(x, y + e) - headZ(x, y - e)) / (2 * e);
    n.set(-dzx, -dzy, 1).normalize();
    return p.set(x + n.x * off, y + n.y * off, z + n.z * off);
  }
  function facePatch(w, h, pe, off, cy, baseOff = 0.0003, R = 36, K = 240) {
    const pos = [], nor = [], uv = [], idx = [], p = new V3(), n = new V3(), out = new V3(), tang = new V3();
    for (let j = 0; j <= R; j++) {
      const u = j / R, r = u < 0.7 ? u / 0.7 * 0.92 : 0.92 + 0.08 * smooth(0, 1, (u - 0.7) / 0.3);
      const lip = r > 0.92 ? (r - 0.92) / 0.08 * Math.PI * 0.5 : 0;
      const hOff = baseOff + (off - baseOff) * Math.cos(lip), tilt = 0.24 * Math.sin(lip);
      for (let k = 0; k <= K; k++) {
        const t = 2 * Math.PI * k / K, c = Math.cos(t), s = Math.sin(t);
        const ux = Math.sign(c) * Math.abs(c) ** (2 / pe), vy = Math.sign(s) * Math.abs(s) ** (2 / pe);
        headSurf(r * ux * w / 2, r * vy * h / 2 + cy, hOff, p, n);
        if (tilt > 0) { out.set(ux * w, vy * h, 0).normalize(); tang.copy(out).addScaledVector(n, -out.dot(n)).normalize(); n.addScaledVector(tang, tilt).normalize(); }
        pos.push(p.x, p.y, p.z); nor.push(n.x, n.y, n.z); uv.push(r * ux * 0.5 + 0.5, r * vy * 0.5 + 0.5);
      }
    }
    for (let j = 0; j < R; j++) for (let k = 0; k < K; k++) {
      const a = j * (K + 1) + k, b = a + 1, c = a + K + 1, d = c + 1; idx.push(a, c, b, b, c, d);
    }
    return {
      position: new Float32Array(pos),
      normal: new Float32Array(nor),
      uv: new Float32Array(uv),
      index: makeIndexArray(idx)
    };
  }

  function eggBase(n, o) { const s = 1 + TD.k * n.y; return o.set(n.x * TD.rx * s, TD.cy + n.y * TD.ry, n.z * TD.rz * s); }
  function eggNormal(p, o) { return o.set(p.x / TD.rx ** 2, (p.y - TD.cy) / TD.ry ** 2, p.z / TD.rz ** 2).normalize(); }

  function computePattern() {
    const phi = (1 + Math.sqrt(5)) / 2, raw = [];
    for (const b of [[0, 1, 3 * phi], [1, 2 + phi, 2 * phi], [phi, 2, phi ** 3]])
      for (const sx of (b[0] ? [1, -1] : [1])) for (const sy of [1, -1]) for (const sz of [1, -1]) {
        const v = [b[0] * sx, b[1] * sy, b[2] * sz];
        raw.push(new V3(v[0], v[1], v[2]), new V3(v[1], v[2], v[0]), new V3(v[2], v[0], v[1]));
      }
    const edges = [];
    for (let i = 0; i < raw.length; i++) for (let j = i + 1; j < raw.length; j++) if (raw[i].distanceTo(raw[j]) < 2.01) edges.push([i, j]);
    const n0 = new V3(0, 0.12, 1).normalize();
    const right = new V3(1, 0, 0).addScaledVector(n0, -n0.x).normalize(), up = new V3().crossVectors(n0, right);
    const q0 = new Quat().setFromUnitVectors(new V3(0, 1, phi).normalize(), n0);
    const verts = raw.map(v => v.clone().normalize().applyQuaternion(q0));
    const ang = v => Math.atan2(v.dot(up), v.dot(right));
    const pent = [...verts].sort((a, b) => b.dot(n0) - a.dot(n0)).slice(0, 5);
    const spin = new Quat().setFromAxisAngle(n0, Math.PI / 2 - ang(pent[0]));
    verts.forEach(v => v.applyQuaternion(spin));
    pent.sort((a, b) => ang(a) - ang(b));
    const adj = verts.map(() => []);
    for (const [i, j] of edges) { adj[i].push(j); adj[j].push(i); }
    const faces = [n0.clone().divideScalar(n0.dot(pent[0]))], fn = new V3(), e1 = new V3(), e2 = new V3();
    for (let j = 0; j < verts.length; j++) for (const i of adj[j]) for (const k of adj[j]) if (i < k) {
      e1.subVectors(verts[i], verts[j]); e2.subVectors(verts[k], verts[j]); fn.crossVectors(e1, e2).normalize();
      if (fn.dot(verts[j]) < 0) fn.negate();
      const d = fn.dot(verts[j]);
      if (d > 0.85 && verts.every(v => fn.dot(v) <= d + 1e-4) && faces.every(m => m.clone().normalize().dot(fn) < 0.99)) faces.push(fn.clone().divideScalar(d));
    }
    return { faces, n0, right, up };
  }

  function wrapToChest(g, pat, S, lift) {
    const pos = g.position, nor = g.normal, count = pos.length / 3;
    const dir = new V3(), p = new V3(), nm = new V3(), r2 = new V3(), u2 = new V3(), q = new V3();
    for (let i = 0; i < count; i++) {
      const k = i * 3;
      const x = pos[k] * S, y = pos[k + 1] * S, z = (pos[k + 2] + lift) * S;
      dir.copy(pat.n0).addScaledVector(pat.right, x / TD.rx).addScaledVector(pat.up, y / TD.rx).normalize();
      mapWithNormal(eggBase, dir, p, nm);
      p.addScaledVector(nm, 0.0006 + z);
      r2.copy(pat.right).addScaledVector(nm, -pat.right.dot(nm)).normalize(); u2.crossVectors(nm, r2);
      q.set(0, 0, 0).addScaledVector(r2, nor[k]).addScaledVector(u2, nor[k + 1]).addScaledVector(nm, nor[k + 2]).normalize();
      pos[k] = p.x; pos[k + 1] = p.y; pos[k + 2] = p.z;
      nor[k] = q.x; nor[k + 1] = q.y; nor[k + 2] = q.z;
    }
    computeBounds(g);
    return g;
  }

  function puck(r, t, seg = 128, arcSteps = 20) {
    const e = Math.min(t * 0.46, r * 0.46), pts = [new V2(1e-4, -t / 2)];
    for (let i = 0; i <= arcSteps; i++) { const a = -Math.PI / 2 + i / arcSteps * Math.PI / 2; pts.push(new V2(r - e + e * Math.cos(a), -t / 2 + e + e * Math.sin(a))); }
    for (let i = 0; i <= arcSteps; i++) { const a = i / arcSteps * Math.PI / 2; pts.push(new V2(r - e + e * Math.cos(a), t / 2 - e + e * Math.sin(a))); }
    pts.push(new V2(1e-4, t / 2));
    return latheGeo(pts, seg);
  }

  function cupGeo(r, open, pSteps = 40, rSteps = 14, seg = 128) {
    const pts = [], th = r * 0.09, rm = r - th * 0.5;
    for (let i = 0; i <= pSteps; i++) { const a = open * (1 - i / pSteps); pts.push(new V2(Math.max(1e-4, (r - th) * Math.sin(a)), (r - th) * Math.cos(a))); }
    for (let i = 1; i <= pSteps; i++) { const a = open * i / pSteps; pts.push(new V2(Math.max(1e-4, r * Math.sin(a)), r * Math.cos(a))); }
    const nx = Math.sin(open), ny = Math.cos(open), tx = ny, ty = -nx;
    for (let i = 1; i <= rSteps; i++) {
      const b = Math.PI * i / rSteps, rr = rm + th * 0.5 * Math.cos(b), off = th * 0.5 * Math.sin(b);
      pts.push(new V2(Math.max(1e-4, rr * nx + off * tx), rr * ny + off * ty));
    }
    return latheGeo(pts, seg);
  }

  const torusY = (R, tube, rSeg = 24, tSeg = 144) => rotateXGeo(torusGeo(R, tube, rSeg, tSeg), Math.PI / 2);

  function toeCurve(g) {
    const p = g.position;
    for (let i = 0; i < p.length; i += 3) {
      const z = p[i + 2];
      if (z > 0.08) p[i + 1] = p[i + 1] + 0.9 * (z - 0.08) ** 2;
    }
    return g;
  }

  function buildProboData(opts = {}) {
    const isLow = opts?.lod === 'mobile';
    const N = isLow ? 128 : 256;
    const brushedPixels = normalTexPixels(fbm(N, 2, isLow ? 64 : 128, 2, 23), N, 5);
    const smudgePixels = opts?.smudge ? grayTexPixels(fbm(N, 3, 3, 4, 37), N, 0.88, 1.0) : null;
    const pat = computePattern();
    const prof = [[0.0005, 0.045], [0.14, 0.045], [0.151, 0.054], [0.156, 0.074], [0.153, 0.094], [0.145, 0.107], [0.131, 0.114], [0.118, 0.116], [0.112, 0.112], [0.0005, 0.11]].map(([r, y]) => new V2(r, y));

    const puckLod = (r, t) => puck(r, t, isLow ? 36 : 128, isLow ? 7 : 20);
    const cupLod = (r, open) => cupGeo(r, open, isLow ? 14 : 40, isLow ? 6 : 14, isLow ? 36 : 128);
    const torusYLod = (R, tube) => torusY(R, tube, isLow ? 10 : 24, isLow ? 48 : 144);
    const lozengeLod = (r0, r1, h, q) => lozenge(r0, r1, h, q, isLow ? 24 : 72, isLow ? 36 : 112);

    const band = (ny0, ny1, h) => {
      const g = sphereGeo(1, isLow ? 64 : 192, isLow ? 10 : 20, 0, Math.PI * 2, Math.acos(ny1), Math.acos(ny0) - Math.acos(ny1));
      const tmp = new V3();
      return deformSphere(g, (n, o) => {
        eggBase(n, o); const t = clamp((n.y - ny0) / (ny1 - ny0), 0, 1);
        return o.addScaledVector(eggNormal(o, tmp), h * Math.pow(Math.sin(Math.PI * t), 0.35));
      }, !isLow);
    };

    const { bowl, stem } = buildLogoShapes(isLow);
    const bevelSegs = isLow ? 4 : 10;
    const piece = (shape, o, extraLift = 0) => wrapToChest(extrudeGeo(shape, { ...o, bevelSegments: bevelSegs }), pat, EMBLEM_SCALE, o.bevelThickness + extraLift);

    // Shared arm geometries across Left/Right limbs, hinges, and identical SC=1 fingers
    const shBall = sphereGeo(0.085, isLow ? 24 : 64, isLow ? 18 : 48);
    const pauldronCup = cupLod(0.108, 0.6 * Math.PI);
    const pauldronRing = torusYLod((0.108 - 0.108 * 0.045) * Math.sin(0.6 * Math.PI), 0.006);
    const upperArm = lozengeLod(0.074, 0.08, 0.225, 7);
    const elbowPuck = puckLod(0.088, 0.024);
    const elbowRing = torusYLod(0.088 * 0.7, 0.0042);
    const elbowCore = sphereGeo(0.08, isLow ? 24 : 64, isLow ? 18 : 48);
    const forearm = lozengeLod(0.08, 0.09, 0.24, 6);
    const cuff = puckLod(0.0905, 0.03);
    const cuffRing = torusYLod(0.0905, 0.0036);
    const wristBall = sphereGeo(0.05, isLow ? 18 : 48, isLow ? 14 : 32);
    const wristRing = torusYLod(0.049, 0.004);
    const palm = roundedBoxGeo(0.05, 0.082, 0.1, isLow ? 2 : 6, 0.024);
    const fingerRing = torusGeo(0.0132, 0.0024, isLow ? 6 : 10, isLow ? 16 : 32);
    const SC = [1, 1.08, 1, 0.86], LEN = [0.024, 0.02, 0.016];
    const capSeg = isLow ? 4 : 8, capRad = isLow ? 12 : 24;
    const fingerCapByScale = {};
    const fingerCaps = [];
    for (let k = 0; k < 4; k++) {
      const sc = SC[k];
      const set = (fingerCapByScale[sc] ??= LEN.map((l, j) => capsuleGeo(0.0122 - 0.0006 * j, l * sc, capSeg, capRad)));
      fingerCaps.push(...set);
    }
    const thumbCaps = [
      capsuleGeo(0.0135, 0.019, capSeg, capRad),
      capsuleGeo(0.0125, 0.015, capSeg, capRad)
    ];

    const arm = {
      shoulderBall: shBall,
      pauldronCup,
      pauldronRing,
      upperArm,
      elbowPuckA: elbowPuck,
      elbowRingA: elbowRing,
      elbowPuckB: elbowPuck,
      elbowRingB: elbowRing,
      elbowCore,
      forearm,
      cuff,
      cuffRing,
      wristBall,
      wristRing,
      palm,
      fingerRing,
      fingerCaps,
      thumbCaps,
    };

    // Shared leg geometries across Left/Right limbs and knee hinges
    const hipCup = cupLod(0.13, 0.62 * Math.PI);
    const hipCupRing = torusYLod((0.13 - 0.13 * 0.045) * Math.sin(0.62 * Math.PI), 0.006);
    const hipBall = sphereGeo(0.118, isLow ? 24 : 64, isLow ? 18 : 48);
    const thigh = lozengeLod(0.112, 0.108, 0.13, 7);
    const kneePuck = puckLod(0.095, 0.024);
    const kneeRing = torusYLod(0.095 * 0.7, 0.0042);
    const kneeCore = sphereGeo(0.1, isLow ? 24 : 64, isLow ? 18 : 48);
    const shin = lozengeLod(0.096, 0.095, 0.13, 6);
    const ankleRing = puckLod(0.085, 0.03);
    const ankleGlow = torusYLod(0.0862, 0.003);
    const ankleMetal = torusYLod(0.0858, 0.004);
    const shaft = [[0.0005, 0.03], [0.124, 0.03], [0.129, 0.08], [0.124, 0.22], [0.127, 0.31], [0.13, 0.332], [0.122, 0.348], [0.106, 0.352], [0.091, 0.347], [0.083, 0.34], [0.0005, 0.338]].map(([r, y]) => new V2(r, y));
    const boot = latheGeo(smoothProfile(shaft, isLow ? 28 : 80), isLow ? 40 : 128);
    const bootCap = cylinderGeo(0.085, 0.085, 0.006, isLow ? 32 : 96);
    const bootCollar = torusYLod(0.118, 0.02);
    const toe = toeCurve(translateGeo(superGeo(0.142, 0.1, 0.19, 2.4, isLow ? 32 : 96, isLow ? 22 : 64, !isLow), 0, 0.1, 0.05));
    const sole = toeCurve(translateGeo(scaleGeo(cylinderGeo(1, 1, 0.034, isLow ? 36 : 128), 0.152, 1, 0.207), 0, 0.017, 0.05));
    const soleGlow = toeCurve(translateGeo(scaleGeo(rotateXGeo(torusGeo(1, 0.02, isLow ? 8 : 10, isLow ? 48 : 160), Math.PI / 2), 0.153, 0.11, 0.208), 0, 0.035, 0.05));

    const leg = {
      hipCup,
      hipCupRing,
      hipBall,
      thigh,
      kneePuckA: kneePuck,
      kneeRingA: kneeRing,
      kneePuckB: kneePuck,
      kneeRingB: kneeRing,
      kneeCore,
      shin,
      ankleRing,
      ankleGlow,
      ankleMetal,
      boot,
      bootCap,
      bootCollar,
      toe,
      sole,
      soleGlow,
    };

    const patchR = isLow ? 10 : 36, patchK = isLow ? 64 : 240;
    const geos = {
      headShell: deformSphere(sphereGeo(1, isLow ? 56 : 144, isLow ? 42 : 108), headMap, !isLow),
      bezel: facePatch(SCREEN.bezelW, SCREEN.bezelH, SCREEN.bezelExp, 0.0065, SCREEN.cy, 0.0003, patchR, patchK),
      glass: facePatch(SCREEN.glassW, SCREEN.glassH, SCREEN.glassExp, 0.0082, SCREEN.cy, 0.0066, patchR, patchK),
      earCup: latheGeo(smoothProfile(prof, isLow ? 28 : 80), isLow ? 40 : 128),
      earCollar: cylinderGeo(0.152, 0.16, 0.07, isLow ? 36 : 128),
      earDisc: cylinderGeo(0.108, 0.108, 0.008, isLow ? 36 : 128),
      earRing: torusGeo(0.124, 0.0042, isLow ? 8 : 12, isLow ? 48 : 160),

      neck: puckLod(0.15, NECK_H + 0.05),
      neckCup: rotateXGeo(torusGeo(0.162, 0.024, isLow ? 10 : 24, isLow ? 44 : 128), Math.PI / 2),
      neckRing: torusYLod(0.152, 0.0045),
      dotGeo: sphereGeo(0.0075, isLow ? 10 : 16, isLow ? 8 : 12),

      torsoShell: deformSphere(sphereGeo(1, isLow ? 64 : 192, isLow ? 48 : 144), eggBase, !isLow),
      collar: band(0.76, 0.92, 0.012),
      waistBand: band(-0.82, -0.62, 0.01),
      emblemChevron: piece(bowl, { depth: 0.15, bevelThickness: 0.052, bevelSize: 0.048 }),
      emblemRim: piece(stem, { depth: 0.085, bevelThickness: 0.042, bevelSize: 0.078 }),
      emblemFill: piece(stem, { depth: 0.155, bevelThickness: 0.048, bevelSize: 0.015 }, 0.012),

      armL: arm,
      armR: arm,
      legL: leg,
      legR: leg,

      contactShadow: planeGeo(1.38, 0.92),
      soleShadow: planeGeo(0.46, 0.54),
    };

    const patFacesFlat = new Float64Array(pat.faces.length * 3);
    pat.faces.forEach((f, i) => { patFacesFlat[i * 3] = f.x; patFacesFlat[i * 3 + 1] = f.y; patFacesFlat[i * 3 + 2] = f.z; });
    const patN0 = new Float64Array([pat.n0.x, pat.n0.y, pat.n0.z]);

    const transfer = [brushedPixels.buffer, patFacesFlat.buffer, patN0.buffer];
    if (smudgePixels) transfer.push(smudgePixels.buffer);
    const seenGeo = new Set();
    const collectGeoTransfers = obj => {
      if (!obj || typeof obj !== 'object' || seenGeo.has(obj)) return;
      seenGeo.add(obj);
      if (obj.position instanceof Float32Array) {
        if (!obj.bbox) computeBounds(obj);
        transfer.push(obj.position.buffer, obj.normal.buffer);
        if (obj.uv) transfer.push(obj.uv.buffer);
        if (obj.sDir) transfer.push(obj.sDir.buffer);
        if (obj.index) transfer.push(obj.index.buffer);
        if (obj.bbox) transfer.push(obj.bbox.buffer);
        if (obj.bsphere) transfer.push(obj.bsphere.buffer);
        return;
      }
      if (Array.isArray(obj)) obj.forEach(collectGeoTransfers);
      else Object.values(obj).forEach(collectGeoTransfers);
    };
    collectGeoTransfers(geos);

    return {
      payload: { brushedPixels, smudgePixels, patFacesFlat, patN0, geos },
      transfer
    };
  }

  return { buildProboData };
}

function spawnProboWorkerTask(opts = {}) {
  if (typeof Worker === 'undefined' || typeof Blob === 'undefined' || typeof URL === 'undefined' || typeof URL.createObjectURL !== 'function') {
    let cancelled = false;
    return {
      promise: Promise.resolve().then(() => (cancelled ? null : proboWorkerFactory().buildProboData(opts).payload)),
      cancel() { cancelled = true; }
    };
  }

  let worker = null;
  let blobUrl = null;
  let settled = false;
  let resolvePromise = null;

  const cleanup = () => {
    if (worker) {
      worker.onmessage = null;
      worker.onerror = null;
      worker.terminate();
      worker = null;
    }
    if (blobUrl) {
      URL.revokeObjectURL(blobUrl);
      blobUrl = null;
    }
  };

  const promise = new Promise(resolve => {
    resolvePromise = resolve;
    try {
      const code = `const api=(${proboWorkerFactory.toString()})();self.onmessage=e=>{const r=api.buildProboData(e.data);self.postMessage(r.payload,r.transfer)};`;
      blobUrl = URL.createObjectURL(new Blob([code], { type: 'text/javascript' }));
      worker = new Worker(blobUrl);
      worker.onmessage = e => {
        if (settled) return;
        settled = true;
        cleanup();
        resolve(e.data);
      };
      worker.onerror = () => {
        if (settled) return;
        settled = true;
        cleanup();
        resolve(proboWorkerFactory().buildProboData(opts).payload);
      };
      worker.postMessage(opts);
    } catch {
      settled = true;
      cleanup();
      resolve(proboWorkerFactory().buildProboData(opts).payload);
    }
  });

  return {
    promise,
    cancel() {
      if (settled) return;
      settled = true;
      cleanup();
      resolvePromise?.(null);
    }
  };
}

const sharedWorkerEntries = new Map();

function getOrCreateWorkerEntry(opts = {}) {
  const smudge = Boolean(opts?.smudge);
  const lod = opts?.lod === 'mobile' ? 'mobile' : 'high';
  const key = `${smudge}:${lod}`;
  let entry = sharedWorkerEntries.get(key);
  if (!entry) {
    const task = spawnProboWorkerTask({ smudge, lod });
    entry = {
      key,
      task,
      refs: 0,
      settled: false,
      data: null,
      promise: null,
    };
    entry.promise = task.promise
      .then(data => {
        if (!data) {
          if (sharedWorkerEntries.get(key) === entry) sharedWorkerEntries.delete(key);
          return null;
        }
        entry.settled = true;
        entry.data = data;
        return data;
      })
      .catch(() => {
        if (sharedWorkerEntries.get(key) === entry) sharedWorkerEntries.delete(key);
        return null;
      });
    sharedWorkerEntries.set(key, entry);
  }
  return entry;
}

export function acquireSharedProboWorkerData(opts = {}) {
  const entry = getOrCreateWorkerEntry(opts);
  if (entry.settled) return Promise.resolve(entry.data);
  entry.refs += 1;
  return entry.promise;
}

if (typeof window !== 'undefined') {
  window.addEventListener('pagehide', e => {
    if (!e.persisted) {
      for (const entry of sharedWorkerEntries.values()) {
        entry.task?.cancel?.();
      }
      sharedWorkerEntries.clear();
    }
  });
}

export function acquireProboWorkerTask(opts = {}) {
  const entry = getOrCreateWorkerEntry(opts);
  if (entry.settled) {
    let cancelled = false;
    return {
      promise: Promise.resolve().then(() => (cancelled ? null : entry.data)),
      cancel() {
        cancelled = true;
      },
    };
  }

  entry.refs += 1;
  let cancelled = false;
  let resolveLocal = null;
  const promise = new Promise(resolve => {
    resolveLocal = resolve;
    entry.promise.then(data => {
      if (!cancelled) resolve(data);
    });
  });

  return {
    promise,
    cancel() {
      if (cancelled) return;
      cancelled = true;
      resolveLocal?.(null);
      if (!entry.settled) {
        entry.refs -= 1;
        if (entry.refs <= 0) {
          if (sharedWorkerEntries.get(entry.key) === entry) {
            sharedWorkerEntries.delete(entry.key);
          }
          entry.task.cancel();
        }
      }
    },
  };
}
