import { LightningElement } from 'lwc';

export default class SessionMap extends LightningElement {

    mapMarkers = [
        {
            location: {
                Street: 'M G Road',
                City: 'Pune',
                State: 'Maharashtra',
            },

            title: 'Pune Pickup Point',
            description:
                'Intercity cabs, Pune',
        },
        {
            location: {
                Street: 'Shivaji Park',
                City: 'Mumbai',
                State: 'Maharashtra',
            },

            title: 'Mumbai Pickup Point',
            description:
                'Intercity cabs, Mumbai',
        },
        {
            location: {
                Street: 'Ganeshwadi',
                City: 'Nashik',
                State: 'Maharashtra',
            },

            title: 'Nashik Pickup Point',
            description:
                'Intercity cabs, Nashik',
        },
        {
            location: {
                Street: 'Indira Gandhi Medical College',
                City: 'Nagpur',
                State: 'Maharashtra',
            },

            title: 'Nagpur Pickup Point',
            description:
                'Intercity cabs, Nagpur',
        }
        
    ];

    markersTitle = 'Coordinates for Centering';

    center = {
        location: { Latitude: '19.7515', Longitude: '75.7139' },
    };

}