# AI Collective Meetup 20 November

## Demo
To run the demo, please add your openAI api key in the demo/laptop-webshop/.env file.

After this, you need to install all the dependencies:
`cd demo/server && npm i`
`cd demo/laptop-webshop && npm i`

you can run the server (demo/server) with `cd demo/server && npm run start:dev`
You can run the webshop (demo/laptop-webshop) with `cd demo/laptop-webshop && npm run dev`.

After this, the webshop will be available at `http://localhost:3000`

The laptops are a mocked in demo/server/db.json

## Presentation
To run the presentation, first install the dependencies: `cd presentation && hpm i`
After that, you can run the presentation with `cd presentation && npm run dev`.
The slides are using slidev, a markup presentation framework.
The exported slides are found at `presentation/slides-export.pdf`