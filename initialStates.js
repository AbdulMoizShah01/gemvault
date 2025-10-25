import { setGemstones } from "./redux/actions";
import { getAllOfCollection } from "./utils";

const initialFetches = {
  globals: [
    {
      name: "Gemstones",
      fetcher: async () => {
        try {
          console.log('Starting gemstones fetch');
          const gemstones = await getAllOfCollection("Gemstones"); // Note the capital G in "Gemstones"
          console.log("Fetched Gemstones:", gemstones);
          
          if (!gemstones || gemstones.length === 0) {
            console.warn('No gemstones found in collection');
            return [];
          }
          
          return gemstones;
        } catch (error) {
          console.error("Error fetching gemstones:", error);
          return [];
        }
      },
      reduxAction: setGemstones,
    },
  ],
};

export default async function getInitialStates(reduxDispatchHook) {
  // Execute all global fetches
  initialFetches.globals?.forEach((obj) => {
    obj
      ?.fetcher()
      ?.then((data) => reduxDispatchHook(obj?.reduxAction(data)))
      ?.catch((error) => console.error(`Error in ${obj.name} fetch:`, error));
  });
}
