import Runtime "mo:core/Runtime";
import Set "mo:core/Set";
import AdminLib "../lib/admin";

mixin (admins : Set.Set<Principal>) {
  // Admin: add a new admin principal
  public shared ({ caller }) func addAdmin(newAdmin : Principal) : async () {
    AdminLib.addAdmin(admins, caller, newAdmin);
  };

  // Admin: remove an admin principal
  public shared ({ caller }) func removeAdmin(target : Principal) : async () {
    AdminLib.removeAdmin(admins, caller, target);
  };

  // Admin: list all admins
  public shared ({ caller }) func listAdmins() : async [Principal] {
    if (not AdminLib.isAdmin(admins, caller)) Runtime.trap("Unauthorized: caller is not an admin");
    AdminLib.listAdmins(admins);
  };

  // Public: check if a principal is admin
  public query func isAdmin(principal : Principal) : async Bool {
    AdminLib.isAdmin(admins, principal);
  };
};
