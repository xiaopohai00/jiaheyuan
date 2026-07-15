/**
 * 高德地图（AMAP）POI 周边搜索封装。
 *
 * 浏览器 navigator.geolocation 返回的是 WGS-84（GPS）坐标，
 * 高德用的是 GCJ-02（火星坐标系）。不调转换的话在中国会偏几百米，
 * "附近娱乐" 就可能搜到隔壁城区去。这里做标准纠偏。
 */

const AMAP_KEY = process.env.AMAP_KEY;
const BASE = "https://restapi.amap.com/v3";

export interface PoiItem {
  id: string;
  name: string;
  type: string;
  address: string;
  distance: number; // 米
  rating: string;
  location: string; // "lng,lat"
}

/** WGS-84 -> GCJ-02（火星坐标系） */
export function wgs84ToGcj02(lng: number, lat: number): [number, number] {
  if (outOfChina(lng, lat)) return [lng, lat];
  let dLat = transformLat(lng - 105.0, lat - 35.0);
  let dLng = transformLng(lng - 105.0, lat - 35.0);
  const radLat = (lat / 180.0) * Math.PI;
  let magic = Math.sin(radLat);
  magic = 1 - 0.00669342162296594323 * magic * magic;
  const sqrtMagic = Math.sqrt(magic);
  dLat = (dLat * 180.0) / (((1 - 0.00669342162296594323) * 6378245.0) / (magic * sqrtMagic) * Math.PI);
  dLng = (dLng * 180.0) / ((6378245.0 / sqrtMagic) * Math.cos(radLat) * Math.PI);
  return [lng + dLng, lat + dLat];
}

function outOfChina(lng: number, lat: number): boolean {
  return lng < 72.004 || lng > 137.8347 || lat < 0.8293 || lat > 55.8271;
}

function transformLat(lng: number, lat: number): number {
  let ret =
    -100.0 + 2.0 * lng + 3.0 * lat + 0.2 * lat * lat + 0.1 * lng * lat + 0.2 * Math.sqrt(Math.abs(lng));
  ret += ((20.0 * Math.sin(6.0 * lng * Math.PI) + 20.0 * Math.sin(2.0 * lng * Math.PI)) * 2.0) / 3.0;
  ret += ((20.0 * Math.sin(lat * Math.PI) + 40.0 * Math.sin((lat / 3.0) * Math.PI)) * 2.0) / 3.0;
  ret += ((160.0 * Math.sin((lat / 12.0) * Math.PI) + 320.0 * Math.sin((lat * Math.PI) / 30.0)) * 2.0) / 3.0;
  return ret;
}

function transformLng(lng: number, lat: number): number {
  let ret = 300.0 + lng + 2.0 * lat + 0.1 * lng * lng + 0.1 * lng * lat + 0.1 * Math.sqrt(Math.abs(lng));
  ret += ((20.0 * Math.sin(6.0 * lng * Math.PI) + 20.0 * Math.sin(2.0 * lng * Math.PI)) * 2.0) / 3.0;
  ret += ((20.0 * Math.sin(lng * Math.PI) + 40.0 * Math.sin((lng / 3.0) * Math.PI)) * 2.0) / 3.0;
  ret += ((150.0 * Math.sin((lng / 12.0) * Math.PI) + 300.0 * Math.sin((lng / 30.0) * Math.PI)) * 2.0) / 3.0;
  return ret;
}

/**
 * 搜索指定坐标附近的娱乐场所。
 * 覆盖：KTV / 密室逃脱 / 剧本杀 / 桌游 / 电影院 / 游乐场 / 演出 / 网吧电竞 / 轰趴 / 真人 CS / 迪厅
 */
export async function searchNearbyEntertainment(
  gcjLng: number,
  gcjLat: number,
  radius = 5000,
): Promise<PoiItem[]> {
  if (!AMAP_KEY) {
    console.warn("[amap] AMAP_KEY 未配置，跳过 POI 搜索");
    return [];
  }

  const keywords =
    "KTV|密室逃脱|剧本杀|桌游|电影院|游乐场|演出|网吧电竞|轰趴|真人CS|迪厅|游乐园|洗浴足疗|棋牌";

  const params = new URLSearchParams({
    key: AMAP_KEY,
    location: `${gcjLng.toFixed(6)},${gcjLat.toFixed(6)}`,
    radius: String(radius),
    keywords,
    sortrule: "distance", // 按距离最近优先
    offset: "20",
    page: "1",
    extensions: "base",
    output: "JSON",
  });

  const url = `${BASE}/place/around?${params.toString()}`;
  const res = await fetch(url);
  if (!res.ok) {
    console.warn(`[amap] 请求失败 HTTP ${res.status}`);
    return [];
  }
  const data = await res.json();
  if (data.status !== "1") {
    console.warn(`[amap] 返回异常 info=${data.info}`);
    return [];
  }

  return (data.pois ?? []).map((p: any) => ({
    id: p.id,
    name: p.name,
    type: p.type || "休闲娱乐",
    address: p.address || "",
    distance: Number(p.distance) || 0,
    rating: p.biz_ext?.rating || "",
    location: p.location,
  }));
}

/** 把 POI 列表拼成放进 prompt 的自然语言 */
export function poisToText(pois: PoiItem[]): string {
  if (pois.length === 0) return "（当前暂未查到附近的娱乐场所数据）";
  return pois
    .slice(0, 12)
    .map(
      (p, i) =>
        `${i + 1}. ${p.name}（${p.type}）— 距你约 ${p.distance} 米，评分 ${p.rating || "暂无"}，地址：${p.address || "未知"}`,
    )
    .join("\n");
}
