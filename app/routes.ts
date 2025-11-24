import { type RouteConfig, index, layout, prefix, route } from "@react-router/dev/routes";

export default [
    layout('routes/main/layout.tsx',[
    index("routes/main/home.tsx"), 
    route("about","routes/main/about.tsx"),
    route("maps","routes/main/maps.tsx"),
    route("history","routes/main/history.tsx"),
    route("places","routes/main/places.tsx"),
    route("place/:placeId","routes/main/place.tsx"),
    ]),

    //Nested Routes
    layout('routes/dashboard/layout.tsx',[
        route('dashboard', 'routes/dashboard/dashboard.tsx'), 
        ...prefix('dashboard',[
        route('profile', 'routes/dashboard/profile.tsx'),
        route('history', 'routes/dashboard/history.tsx'),
        ]),
       
    ])
] satisfies RouteConfig;
