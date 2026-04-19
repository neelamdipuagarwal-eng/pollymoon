module {
  public type ProductId = Nat;

  public type Product = {
    id : ProductId;
    name : Text;
    color : Text;
    voltageRating : Text;
    temperatureRange : Text;
    width : Text;
    materialComposition : Text;
    certifications : [Text];
    useCases : [Text];
    description : Text;
  };

  public type ProductInput = {
    name : Text;
    color : Text;
    voltageRating : Text;
    temperatureRange : Text;
    width : Text;
    materialComposition : Text;
    certifications : [Text];
    useCases : [Text];
    description : Text;
  };
};
