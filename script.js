// JavaScript
console.log('Hello world!');
import {LeafletMap,TileLayer,Marker,Popup,Icon,Circle, Polygon} from 'leaflet';
const map = new LeafletMap('map').setView([32.835949903836166, 129.70276145795538], 50);

//new TileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
//maxZoom: 19,
//attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
//}).addTo(map);

new TileLayer('https://cyberjapandata.gsi.go.jp/xyz/std/{z}/{x}/{y}.png', {attribution: '<a href="https://maps.gsi.go.jp/development/ichiran.html" target="_blank">国土地理院</a>',}).addTo(map);

// クリック位置の緯度経度表示
const popup = new Popup();

function onMapClick(e) {
  popup
    .setLatLng(e.latlng)
    .setContent("ここは" + e.latlng.toString() + "です")
    .openOn(map);
}

map.on('click', onMapClick);

//アイコン
//const whiteIcon = new Icon({
  //iconUrl: 'images/ico.png',
 // shadowUrl: 'images/ico_shadow.png',

//iconSize:     [40, 40], // size of the icon
//shadowSize:   [40, 40], // size of the shadow
//iconAnchor:   [20, 40], // point of the icon which will correspond to marker's location
//shadowAnchor: [20, 40],  // the same for the shadow
//popupAnchor:  [0, -42] // point from which the popup should open relative to the iconAnchor
//});

//new Marker([32.835949903836166, 129.70276145795538], {icon: whiteIcon}).addTo(map).bindPopup('大好きな場所🌊').openPopup();

//複数アイコンをまとめて定義
class circleIcon extends Icon {
  static defaultOptions = {
    shadowUrl: 'images/ico_shadow.png',
    iconSize: [40, 40],
    shadowSize: [40, 40],
    iconAnchor: [20, 40],
    shadowAnchor: [20, 40],
    popupAnchor: [0, -42]
  };
}

const whiteIcon = new circleIcon({ iconUrl: 'images/ico.png' }),
	pinkIcon = new circleIcon({ iconUrl: 'images/ico_pink.png' }),
	blueIcon = new circleIcon({ iconUrl: 'images/ico_blue.png' });

  
new Marker([32.835949903836166, 129.70276145795538], { icon: whiteIcon }).addTo(map).bindPopup('大好きな場所🌊').openPopup();
new Marker([32.841727, 129.700261], { icon: pinkIcon }).addTo(map).bindPopup('ここら辺に石碑があります').openPopup();
new Marker([32.753129, 129.871026], { icon: blueIcon }).addTo(map).bindPopup('ここからバスに乗って向かいます').openPopup();

const circle = new Circle([32.793624, 129.7863018], {
  color: 'navy', //円の輪郭線の色
  fillColor: 'rgb(56, 2, 250)', //円の塗りつぶしの色
  fillOpacity: 0.3, //塗りつぶしの不透明度
  radius: 10000 //半径、メートルで指定
}).addTo(map);

circle.bindPopup("半径1kmの範囲");

// 多角形の表示
const polygon = new Polygon([
  [32.835949903836166, 129.70276145795538],
  [32.841727, 129.700261],
  [32.753129, 129.871026]
], {
  color: 'red',
  fillColor: '#f03',
  fillOpacity: 0.3
}).addTo(map);