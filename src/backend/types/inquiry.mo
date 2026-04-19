import CommonTypes "common";

module {
  public type InquiryId = Nat;

  public type InquiryStatus = {
    #new_;
    #contacted;
    #quoteSent;
    #resolved;
  };

  public type Inquiry = {
    id : InquiryId;
    name : Text;
    email : Text;
    company : Text;
    productInterest : Text;
    message : Text;
    var status : InquiryStatus;
    var internalNotes : Text;
    timestamp : CommonTypes.Timestamp;
  };

  public type InquiryPublic = {
    id : InquiryId;
    name : Text;
    email : Text;
    company : Text;
    productInterest : Text;
    message : Text;
    status : InquiryStatus;
    internalNotes : Text;
    timestamp : CommonTypes.Timestamp;
  };

  public type InquiryInput = {
    name : Text;
    email : Text;
    company : Text;
    productInterest : Text;
    message : Text;
  };
};
