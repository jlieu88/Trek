import { CollectionConfig } from "payload/types";

const Destinations: CollectionConfig = {
    slug: 'destinations',
    labels: {
        singular: 'Destination',
        plural: 'Destinations',
    },
    admin: {
        useAsTitle: 'properties.name',
    },
    auth: false,
    access: {
        read: () => true,
    },
    fields: [
        {
            name: 'type',
            type: 'select',
            options: [
                { label: 'Feature', value: 'Feature' },
            ],
            required: true,
        },
        {
            name: 'geometry',
            type: 'point',
            required: false,
        },
        {
            name: 'properties',
            type: 'group',
            fields: [
                {
                    name: 'mapbox_id',
                    type: 'text',
                },
                {
                    name: 'osm_id',
                    type: 'text',
                },
                {
                    name: 'wikidata_id',
                    type: 'text',
                },
                {
                    name: 'geonames_id',
                    type: 'number',
                },
                {
                    name: 'wikipedia_url',
                    type: 'text',
                },
                {
                    name: 'destination_type',
                    type: 'select',
                    options: [
                        { label: 'POI', value: 'poi' },
                        { label: 'Address', value: 'address' },
                        { label: 'Area', value: 'area' },
                    ],
                    required: true,
                },
                {
                    name: 'name',
                    type: 'text',
                    required: true,
                },
                {
                    name: 'description',
                    type: 'textarea',
                },
                {
                    name: 'address',
                    type: 'text',
                    admin: {
                        condition: (data, siblingData) => siblingData.destination_type !== 'area',
                    },
                },
                {
                    name: 'main_photo',
                    type: 'relationship',
                    relationTo: 'media',
                },
                {
                    name: 'poi_category',
                    type: 'text',
                    admin: {
                        condition: (data, siblingData) => siblingData.destination_type === 'poi',
                    },
                },
                {
                    name: 'timezone',
                    type: 'text',
                },
                {
                    name: 'bbox',
                    type: 'group',
                    fields: [
                        {
                            name: 'min_latitude',
                            type: 'number',
                        },
                        {
                            name: 'min_longitude',
                            type: 'number',
                        },
                        {
                            name: 'max_latitude',
                            type: 'number',
                        },
                        {
                            name: 'max_longitude',
                            type: 'number',
                        },
                    ],
                }
            ],
        },
    ],
}

export default Destinations
