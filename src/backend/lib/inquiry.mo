import List "mo:core/List";
import CommonTypes "../types/common";
import Types "../types/inquiry";

module {
  public func toPublic(inquiry : Types.Inquiry) : Types.InquiryPublic {
    {
      id = inquiry.id;
      name = inquiry.name;
      email = inquiry.email;
      company = inquiry.company;
      productInterest = inquiry.productInterest;
      message = inquiry.message;
      status = inquiry.status;
      internalNotes = inquiry.internalNotes;
      timestamp = inquiry.timestamp;
    };
  };

  public func submitInquiry(
    inquiries : List.List<Types.Inquiry>,
    nextId : Nat,
    input : Types.InquiryInput,
    timestamp : CommonTypes.Timestamp,
  ) : Types.InquiryId {
    let inquiry : Types.Inquiry = {
      id = nextId;
      name = input.name;
      email = input.email;
      company = input.company;
      productInterest = input.productInterest;
      message = input.message;
      var status = #new_;
      var internalNotes = "";
      timestamp;
    };
    inquiries.add(inquiry);
    nextId;
  };

  public func listInquiries(inquiries : List.List<Types.Inquiry>) : [Types.InquiryPublic] {
    inquiries.toArray().map<Types.Inquiry, Types.InquiryPublic>(toPublic);
  };

  public func updateInquiryStatus(
    inquiries : List.List<Types.Inquiry>,
    id : Types.InquiryId,
    status : Types.InquiryStatus,
  ) : Bool {
    switch (inquiries.find(func(i) { i.id == id })) {
      case null false;
      case (?inquiry) {
        inquiry.status := status;
        true;
      };
    };
  };

  public func addInquiryNote(
    inquiries : List.List<Types.Inquiry>,
    id : Types.InquiryId,
    note : Text,
  ) : Bool {
    switch (inquiries.find(func(i) { i.id == id })) {
      case null false;
      case (?inquiry) {
        inquiry.internalNotes := note;
        true;
      };
    };
  };
};
