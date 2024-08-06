/**
 * Destinations Examples
 */

import { Address, Area, Place, Destination } from "../destination";


export const p0: Place = {
    _id: "poi.111669182165",
    type: "Feature",
    geometry: {
        type: "Point",
        coordinates: [-123.1119875, 49.28832]
    },
    properties: {
        mapbox_id: "poi.111669182165",
        osm_id: "Q1032014",
        destination_type: 'poi',
        name: "Canada Place",
        description: "Canada Place, 999 Canada Pl, Vancouver, British Columbia V6C 1T1, Canada",
        address: "999 Canada Pl, Vancouver, BC V6C 1T1",
        poi_category: "Landmark",
    }
};

export const ad0: Address = {
    _id: "address.4776928596300268",
    type: "Feature",
    geometry: {
        type: "Point",
        coordinates: [-123.116116, 49.288302]
    },
    properties: {
        mapbox_id: "address.4776928596300268",
        destination_type: 'address',
        name: "Canada Place",
        description: "Canada Place, Vancouver, British Columbia V6C 0B9, Canada",
        address: "Canada Place, Vancouver, BC V6C 0B9"
    }
};

export const ad1: Address = {
    _id: "address.6729116640449260",
    type: "Feature",
    geometry: {
        type: "Point",
        coordinates: [-122.957479, 49.231183]
    },
    properties: {
        mapbox_id: "address.6729116640449260",
        destination_type: 'address',
        name: "Palace Place",
        description: "Palace Place, Burnaby, British Columbia V5E 1Z7, Canada",
        address: "Palace Place, Burnaby, BC V5E 1Z7"
    }
};

export const ar0: Area = {
    _id: "place.83044391",
    type: "Feature",
    geometry: {
        type: "Point",
        coordinates: [-123.11498, 49.260975]
    },
    properties: {
        mapbox_id: "place.83044391",
        destination_type: 'area',
        name: "Vancouver",
        description: "Vancouver, British Columbia, Canada",
        address: "Vancouver, BC"
    }
};

export const ar1: Area = {
    _id: "place.126158887",
    type: "Feature",
    geometry: {
        type: "Point",
        coordinates: [-125.5, 49.6]
    },
    properties: {
        mapbox_id: "place.126158887",
        destination_type: 'area',
        name: "Vancouver Island",
        description: "Vancouver Island, British Columbia, Canada",
        address: "Vancouver Island, BC"
    }
};

export const p1: Place = {
    _id: "poi.120259180685",
    type: "Feature",
    geometry: {
        type: "Point",
        coordinates: [-123.1130065, 49.342513]
    },
    properties: {
        mapbox_id: "poi.120259180685",
        osm_id: "Q862283",
        destination_type: 'poi',
        name: "Capilano Suspension Bridge",
        description: "Capilano Suspension Bridge, 3735 Capilano Road, North Vancouver, British Columbia V7R 4E6, Canada",
        address: "3735 Capilano Road, North Vancouver, BC V7R 4E6",
        poi_category: "Landmark",
    }
};

export const p2: Place = {
    _id: "poi.824633721464",
    type: "Feature",
    geometry: {
        type: "Point",
        coordinates: [-123.115854, 49.343206]
    },
    properties: {
        mapbox_id: "poi.824633721464",
        destination_type: 'poi',
        name: "Nature's Edge Boardwalk",
        description: "Nature's Edge Boardwalk, 3735 Capilano Rd, North Vancouver, British Columbia V7R 4L2, Canada",
        address: "3735 Capilano Rd, North Vancouver, BC V7R 4L2",
        poi_category: "Activity"
    }
};

export const p3: Place = {
    _id: "poi.438086712082",
    type: "Feature",
    geometry: {
        type: "Point",
        coordinates: [-123.073275, 49.325778]
    },
    properties: {
        mapbox_id: "poi.438086712082",
        destination_type: 'poi',
        name: "Lonsdale Ave Overpass",
        description: "Lonsdale Ave Overpass, Lonsdale Ave/Trans-Canada Highway 1, North Vancouver, British Columbia V7M 2J8, Canada",
        address: "Lonsdale Ave/Trans-Canada Highway 1, North Vancouver, BC V7M 2J8",
        poi_category: "Landmark"
    }
};

export const ar2: Area = {
    _id: "place.54036519",
    type: "Feature",
    geometry: {
        type: "Point",
        coordinates: [-123.07238, 49.320023]
    },
    properties: {
        mapbox_id: "place.54036519",
        destination_type: 'area',
        name: "North Vancouver",
        description: "North Vancouver, British Columbia, Canada",
        address: "North Vancouver, BC"
    }
};

export const p4: Place = {
    _id: "poi.936302915472",
    type: "Feature",
    geometry: {
        type: "Point",
        coordinates: [-123.1827095, 49.194793]
    },
    properties: {
        mapbox_id: "poi.936302915472",
        osm_id: "Q321224",
        destination_type: 'poi',
        name: "Vancouver International Airport (YVR)",
        description: "Vancouver International Airport (YVR), 3211 Grant McConachie Way, Richmond, British Columbia V7B 0A4, Canada",
        address: "3211 Grant McConachie Way, Richmond, BC V7B 0A4",
        poi_category: "Other"
    }
};

export const p5: Place = {
    _id: "poi.395136991847",
    type: "Feature",
    geometry: {
        type: "Point",
        coordinates: [-123.173711, 49.197528]
    },
    properties: {
        mapbox_id: "poi.395136991847",
        destination_type: 'poi',
        name: "Vancouver International Airport (YVR) Runway",
        description: "Vancouver International Airport (YVR) Runway, Richmond, British Columbia V7B 0A4, Canada",
        address: "Richmond, BC V7B 0A4",
        poi_category: "Other"
    }
};

export const p6: Place = {
    _id: "poi.68719507571",
    type: "Feature",
    geometry: {
        type: "Point",
        coordinates: [-123.180321, 49.193573]
    },
    properties: {
        mapbox_id: "poi.68719507571",
        destination_type: 'poi',
        name: "Vancouver International Airport Clinic",
        description: "Vancouver International Airport Clinic, Richmond, British Columbia V7B 0A4, Canada",
        address: "Richmond, BC V7B 0A4",
        poi_category: "Other"
    }
};

export const p7: Place = {
    _id: "poi.180388730319",
    type: "Feature",
    geometry: {
        type: "Point",
        coordinates: [-122.59524175, 45.58851725]
    },
    properties: {
        mapbox_id: "poi.180388730319",
        osm_id: "Q1425566",
        destination_type: 'poi',
        name: "Portland International Airport (PDX)",
        description: "Portland International Airport (PDX), 7000 NE Airport Way, Portland, Oregon 97218, United States",
        address: "7000 NE Airport Way, Portland, OR 97218",
        poi_category: "Other"
    }
};

export const p8: Place = {
    _id: "poi.472446458020",
    type: "Feature",
    geometry: {
        type: "Point",
        coordinates: [-123.430504, 48.640843]
    },
    properties: {
        mapbox_id: "poi.472446458020",
        destination_type: 'poi',
        name: "Victoria International Airport (YYJ)",
        description: "Victoria International Airport (YYJ), 1640 Electra Blvd., North Saanich, British Columbia V8L 5V4, Canada",
        address: "1640 Electra Blvd., North Saanich, BC V8L 5V4",
        poi_category: "Other"
    }
};

export const p9: Place = {
    _id: "poi.206158524178",
    type: "Feature",
    geometry: {
        type: "Point",
        coordinates: [-123.1141775, 49.2418825]
    },
    properties: {
        mapbox_id: "poi.206158524178",
        osm_id: "Q1479020",
        destination_type: 'poi',
        name: "Queen Elizabeth Park",
        description: "Queen Elizabeth Park, 4600 Cambie St, Vancouver, British Columbia V5Y 2N1, Canada",
        address: "4600 Cambie St, Vancouver, BC V5Y 2N1",
        poi_category: "Landmark"
    }
};

export const p10: Place = {
    _id: "poi.601295475189",
    type: "Feature",
    geometry: {
        type: "Point",
        coordinates: [-123.113561, 49.241569]
    },
    properties: {
        mapbox_id: "poi.601295475189",
        destination_type: 'poi',
        name: "Queen Elizabeth Park Fountains",
        description: "Queen Elizabeth Park Fountains, 4600 Cambie St, Vancouver, British Columbia V5Y 2N1, Canada",
        address: "4600 Cambie St, Vancouver, BC V5Y 2N1",
        poi_category: "Landmark"
    }
};

export const p11: Place = {
    _id: "poi.103079298833",
    type: "Feature",
    geometry: {
        type: "Point",
        coordinates: [174.965708, -40.971659]
    },
    properties: {
        mapbox_id: "poi.103079298833",
        destination_type: 'poi',
        name: "Queen Elizabeth Park",
        description: "Queen Elizabeth Park, Whareroa Road, Paekākāriki, Wellington 5034, New Zealand",
        address: "Whareroa Road, Paekākāriki, Wellington 5034",
        poi_category: "Landmark"
    }
};

export const p12: Place = {
    _id: "poi.111669225101",
    type: "Feature",
    geometry: {
        type: "Point",
        coordinates: [-123.111199, 49.239123]
    },
    properties: {
        mapbox_id: "poi.111669225101",
        destination_type: 'poi',
        name: "Queen Elizabeth Park Pitch and Putt",
        description: "Queen Elizabeth Park Pitch and Putt, W 33rd at Cambie, Vancouver, British Columbia V5Y 2N1, Canada",
        address: "W 33rd at Cambie, Vancouver, BC V5Y 2N1",
        poi_category: "Activity"
    }
};

export const p13: Place = {
    _id: "poi.386547088551",
    type: "Feature",
    geometry: {
        type: "Point",
        coordinates: [-0.586152, 51.26228]
    },
    properties: {
        mapbox_id: "poi.386547088551",
        destination_type: 'poi',
        name: "Queen Elizabeth Park",
        description: "Queen Elizabeth Park, Railton Rd, Guildford, England GU2 9LP, United Kingdom",
        address: "Railton Rd, Guildford, England GU2 9LP",
        poi_category: "Landmark"
    }
};

export const d1: Destination = {
    _id: "66b1fa25c14e5658ba7f3e6f",
    geometry: {
        type: "Point",
        coordinates: [-123.15692, 49.26404]
    },
    properties: {
        mapbox_id: "",
        destination_type: "poi",
        name: "Glitch Retro Arcade Bar",
        address: "",
        display_name: "Glitch Retro Arcade Bar, 2287, West Broadway, Kitsilano, Vancouver, Metro Vancouver Regional District, British Columbia, V6K, Canada"
    },
    type: "Feature"
}

export const d2: Destination = {
    _id: "66b1fa25c14e5658ba7f3e6f",
    geometry: {
        type: "Point",
        coordinates: [-123.114728, 49.2832641]
    },
    properties: {
        mapbox_id: "",
        destination_type: "poi",
        name: "Levels Nightclub",
        address: "",
        display_name: "Levels Nightclub, 560, Seymour Street, Gastown, Downtown, Vancouver, Metro Vancouver Regional District, British Columbia, V6B 0A8, Canada"
    },
    type: "Feature"
}

export const d3: Destination = {
    _id: "66b1fa25c14e5658ba7f3e6f",
    geometry: {
        type: "Point",
        coordinates: [-123.1266436, 49.2770494]
    },
    properties: {
        mapbox_id: "",
        destination_type: "poi",
        name: "Twelve West",
        address: "",
        display_name: "Twelve West, 1219, Granville Street, Yaletown, Downtown, Vancouver, Metro Vancouver Regional District, British Columbia, V6Z, Canada"
    },
    type: "Feature"
}
