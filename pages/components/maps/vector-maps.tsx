
import React, { FC, Fragment, useState } from "react";
import { Map, Marker, Overlay, Draggable, ZoomControl, GeoJson, GeoJsonFeature, GeoJsonLoader   } from 'pigeon-maps'
import Seo from "@/shared/layout-components/seo/seo";
import Pageheader from "@/shared/layout-components/page-header/pageheader";

interface GeoJsonFeature {
    geometry: {
        type: string;
    };
}
const VectorMaps   = () => { 
    const [center, setCenter] = useState<[number, number]>([50.879, 4.6997])
    const [zoom, setZoom] = useState(11)  

    //Marker 
     const [hue, setHue] = useState(0)
     const color = `hsl(${hue % 360}deg 39% 70%)`
     
     //Draggable
     const [anchor, setAnchor] = useState<[number, number]>([50.879, 4.6997]);
     
     ///
     const geoJsonSample = {
        type: "FeatureCollection",
        features: [
          {
            type: "Feature",
            geometry: { type: "Point", coordinates: [2.0, 48.5] },
            properties: { prop0: "value0" },
          },
        ],
      };
     /////
     const geoJsonLink = "https://raw.githubusercontent.com/isellsoap/deutschlandGeoJSON/main/2_bundeslaender/4_niedrig.geo.json"
      //json feature
      const geoJsonFeatureSample = {
        type: "Feature",
        geometry: { type: "Point", coordinates: [2.0, 48.5] },
        properties: { prop0: "value0" },
      };
return (
<Fragment>

        <Seo title={"Pigeon Maps"} />

        <Pageheader currentpage="Pigeon Maps" activepage="Maps" mainpage="Pigeon Maps" />
    {/* <!-- Start::row-1 --> */}
    <div className="grid grid-cols-12 gap-x-6">
        <div className="xl:col-span-6 col-span-12">
            <div className="box">
                <div className="box-header">
                    <div className="box-title">Basic  Map</div>
                </div>
                <div className="box-body">
                    <div id="vector-map">
                    <Map 
                        height={300}
                        center={center} 
                        zoom={zoom} 
                        onBoundsChanged={({ center, zoom }) => { 
                            setCenter(center) 
                            setZoom(zoom) 
                        }} 
                        />
                    </div>
                </div>
            </div>
        </div>
        <div className="xl:col-span-6 col-span-12">
            <div className="box">
                <div className="box-header">
                    <div className="box-title">Map With Markers</div>
                </div>
                <div className="box-body">
                    <div id="marker-map">
                    <Map height={300} defaultCenter={[50.879, 4.6997]} defaultZoom={11}>
                        <Marker 
                            width={50}
                            anchor={[50.879, 4.6997]} 
                            color={color} 
                            onClick={() => setHue(hue + 20)} 
                        />
                        <Marker 
                            width={50}
                            anchor={[50.879, 4.6997]} 
                            color={color} 
                            onClick={() => setHue(hue + 20)} 
                        >
                            {/* <CustomIcon /> */}
                        </Marker>
                        </Map>
                    </div>
                </div>
            </div>
        </div>
        <div className="xl:col-span-6 col-span-12">
            <div className="box">
                <div className="box-header">
                    <div className="box-title">Map With Image Markers</div>
                </div>
                <div className="box-body">
                    <div id="marker-image-map">
                    <Map height={300} defaultCenter={[50.879, 4.6997]} defaultZoom={11}>  
                        <Overlay anchor={[50.879, 4.6997]} offset={[120, 79]}>
                            <img src='../../../assets/images/brand-logos/desktop-logo.png' width={240} height={158} alt='' />
                        </Overlay>
                    </Map>
                    </div>
                </div>
            </div>
        </div>
        <div className="xl:col-span-6 col-span-12">
            <div className="box">
                <div className="box-header">
                    <div className="box-title">Map With Image Draggable Overlay</div>
                </div>
                <div className="box-body">
                    <div id="lines-map">
                    <Map height={300} defaultCenter={[50.879, 4.6997]} defaultZoom={11}>
                        <Draggable offset={[60, 87]} anchor={anchor} onDragEnd={setAnchor}>
                            <img src="../../../assets/images/brand-logos/desktop-logo.png" width={100} height={95} alt="Pigeon!" />
                        </Draggable>
                    </Map>
                    </div>
                </div>
            </div>
        </div>
        <div className="xl:col-span-6 col-span-12">
            <div className="box">
                <div className="box-header">
                    <div className="box-title">ZoomControl</div>
                </div>
                <div className="box-body">
                    <div id="us-map">
                    <Map height={300} defaultCenter={[50.879, 4.6997]} defaultZoom={11}>
                        <ZoomControl/>
                    </Map>
                    </div>
                </div>
            </div>
        </div>
        <div className="xl:col-span-6 col-span-12">
            <div className="box">
                <div className="box-header">
                    <div className="box-title">GeoJson</div>
                </div>
                <div className="box-body">
                    <div id="russia-map">
                    <Map height={300} defaultCenter={[50.879, 4.6997]} defaultZoom={4}>
                            <GeoJson
                                data={geoJsonSample}
                                styleCallback={(feature: GeoJsonFeature, hover: boolean) => {
                                    if (feature.geometry.type === "LineString") {
                                        return { strokeWidth: "1", stroke: "black" };
                                    }
                                    return {
                                        fill: "#d4e6ec99",
                                        strokeWidth: "1",
                                        stroke: "white",
                                        r: "20",
                                    };
                                }}
                            />
                        </Map>
                    </div>
                </div>
            </div>
        </div>
        <div className="xl:col-span-6 col-span-12">
            <div className="box">
                <div className="box-header">
                    <div className="box-title">GeoJsonLoader</div>
                </div>
                <div className="box-body">
                    <div id="spain-map">
                    <Map height={300} defaultCenter={[50.879, 4.6997]} defaultZoom={4}>
                        <GeoJsonLoader
                            link={geoJsonLink}
                            styleCallback={(feature:GeoJsonFeature, hover:boolean) =>
                            hover
                                ? { fill: '#93c0d099', strokeWidth: '2'}
                                : { fill: '#d4e6ec99', strokeWidth: '1'}
                            }
                        />
                        </Map>
                    </div>
                </div>
            </div>
        </div>
        <div className="xl:col-span-6 col-span-12">
            <div className="box">
                <div className="box-header">
                    <div className="box-title">GeoJsonFeature</div>
                </div>
                <div className="box-body">
                    <div id="canada-map">
                    <Map height={300} defaultCenter={[50.879, 4.6997]} defaultZoom={4}>
                        <GeoJson
                            svgAttributes={{
                                fill: "#d4e6ec99",
                                strokeWidth: "1",
                                stroke: "white",
                                r: "20",
                            }}
                        >
                            <GeoJsonFeature feature={geoJsonFeatureSample} />
                        </GeoJson>
                    </Map>
                    </div>
                </div>
            </div>
        </div>
    </div>
    {/* <!--End::row-1 --> */}
</Fragment>
);
};

export default VectorMaps;

VectorMaps.layout = "Contentlayout"