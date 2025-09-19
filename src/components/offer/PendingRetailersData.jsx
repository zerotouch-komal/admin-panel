import PendingOffers from "./sub-components/PendingOffers";
import PendingShopLogos from "./sub-components/PendingShopLogos";

const PendingRetailersData = () => {
  return (
    <div>
      <h2 className="text-md text-gray-400 font-semibold ml-10 mt-14">
        PENDING RETAILERS DATA
      </h2>
      <div className="bg-white rounded-lg md:mx-4 lg:mx-6 max-xl:mx-8 max-sm:mx-2 my-4 shadow-lg p-6">
        <PendingShopLogos />
        <PendingOffers />
      </div>
    </div>
  );
};

export default PendingRetailersData;
