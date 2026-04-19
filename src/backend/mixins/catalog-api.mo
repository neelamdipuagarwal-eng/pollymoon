import List "mo:core/List";
import Runtime "mo:core/Runtime";
import Set "mo:core/Set";
import AdminLib "../lib/admin";
import CatalogLib "../lib/catalog";
import CatalogTypes "../types/catalog";
import CommonTypes "../types/common";

mixin (
  admins : Set.Set<Principal>,
  products : List.List<CatalogTypes.Product>,
  nextProductId : CommonTypes.Counter,
) {
  // Public: list all products
  public query func listProducts() : async [CatalogTypes.Product] {
    CatalogLib.listProducts(products);
  };

  // Public: get a single product
  public query func getProduct(id : CatalogTypes.ProductId) : async ?CatalogTypes.Product {
    CatalogLib.getProduct(products, id);
  };

  // Admin: create a product
  public shared ({ caller }) func addProduct(input : CatalogTypes.ProductInput) : async CatalogTypes.ProductId {
    if (not AdminLib.isAdmin(admins, caller)) Runtime.trap("Unauthorized: caller is not an admin");
    let id = CatalogLib.addProduct(products, nextProductId.value, input);
    nextProductId.value += 1;
    id;
  };

  // Admin: update a product
  public shared ({ caller }) func updateProduct(id : CatalogTypes.ProductId, input : CatalogTypes.ProductInput) : async Bool {
    if (not AdminLib.isAdmin(admins, caller)) Runtime.trap("Unauthorized: caller is not an admin");
    CatalogLib.updateProduct(products, id, input);
  };

  // Admin: delete a product
  public shared ({ caller }) func deleteProduct(id : CatalogTypes.ProductId) : async Bool {
    if (not AdminLib.isAdmin(admins, caller)) Runtime.trap("Unauthorized: caller is not an admin");
    CatalogLib.deleteProduct(products, id);
  };
};
