import List "mo:core/List";
import Runtime "mo:core/Runtime";
import Set "mo:core/Set";
import Time "mo:core/Time";
import AdminLib "../lib/admin";
import InquiryLib "../lib/inquiry";
import InquiryTypes "../types/inquiry";
import CommonTypes "../types/common";

mixin (
  admins : Set.Set<Principal>,
  inquiries : List.List<InquiryTypes.Inquiry>,
  nextInquiryId : CommonTypes.Counter,
) {
  // Public: submit a new inquiry
  public shared func submitInquiry(input : InquiryTypes.InquiryInput) : async InquiryTypes.InquiryId {
    let id = InquiryLib.submitInquiry(inquiries, nextInquiryId.value, input, Time.now());
    nextInquiryId.value += 1;
    id;
  };

  // Admin: list all inquiries
  public shared ({ caller }) func listInquiries() : async [InquiryTypes.InquiryPublic] {
    if (not AdminLib.isAdmin(admins, caller)) Runtime.trap("Unauthorized: caller is not an admin");
    InquiryLib.listInquiries(inquiries);
  };

  // Admin: update inquiry status
  public shared ({ caller }) func updateInquiryStatus(id : InquiryTypes.InquiryId, status : InquiryTypes.InquiryStatus) : async Bool {
    if (not AdminLib.isAdmin(admins, caller)) Runtime.trap("Unauthorized: caller is not an admin");
    InquiryLib.updateInquiryStatus(inquiries, id, status);
  };

  // Admin: add internal note to inquiry
  public shared ({ caller }) func addInquiryNote(id : InquiryTypes.InquiryId, note : Text) : async Bool {
    if (not AdminLib.isAdmin(admins, caller)) Runtime.trap("Unauthorized: caller is not an admin");
    InquiryLib.addInquiryNote(inquiries, id, note);
  };
};
