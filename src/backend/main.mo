import List "mo:core/List";
import Set "mo:core/Set";
import Principal "mo:core/Principal";
import CatalogTypes "types/catalog";
import InquiryTypes "types/inquiry";
import CommonTypes "types/common";
import CatalogApi "mixins/catalog-api";
import InquiryApi "mixins/inquiry-api";
import AdminApi "mixins/admin-api";
import AdminLib "lib/admin";
import CatalogLib "lib/catalog";

shared ({ caller = deployer }) actor class () {
  // Admin state — deployer becomes first admin
  let admins = Set.empty<Principal>();
  admins.add(deployer);

  // Product catalog state
  let products = List.empty<CatalogTypes.Product>();
  let nextProductId : CommonTypes.Counter = { var value = 1 };

  // Inquiry state
  let inquiries = List.empty<InquiryTypes.Inquiry>();
  let nextInquiryId : CommonTypes.Counter = { var value = 1 };

  // Seed sample products on first deploy
  CatalogLib.seedProducts(products, nextProductId);

  include AdminApi(admins);
  include CatalogApi(admins, products, nextProductId);
  include InquiryApi(admins, inquiries, nextInquiryId);
};
