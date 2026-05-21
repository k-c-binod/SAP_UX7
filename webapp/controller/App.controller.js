// for all Uppercase.
// sap.ui.define([
//     "sap/ui/core/mvc/Controller",
//     "sap/ui/model/json/JSONModel"
// ], function (Controller, JSONModel) {
//     "use strict";

//     return Controller.extend("demo.pro.project8.controller.App", {

//         onInit: function () {
//             var oModel = new JSONModel({
//                 inputText: ""
//             });
//             this.getView().setModel(oModel);
//         },

//        onLiveChange: function (oEvent) {
//     var sValue = oEvent.getParameter("value") || "";

//     // convert to uppercase
//     var sUpper = sValue.toUpperCase();

//     // update only the model (UI updates automatically via binding)
//     this.getView().getModel().setProperty("/inputText", sUpper);
// }

//     });
// });

// hide and show password

// sap.ui.define([
//     "sap/ui/core/mvc/Controller",
//     "sap/ui/model/json/JSONModel"
// ], function (Controller, JSONModel) {
//     "use strict";

//     return Controller.extend("demo.pro.project8.controller.App", {
//         onInit: function () {
//             var oModel = new JSONModel({
//                 password: "",
//                 inputType: "Password",
//                 buttonText: "Show Password"
//             });

//             this.getView().setModel(oModel);
//         },

//         onTogglePassword: function () {
//             var oModel = this.getView().getModel();
//             var sCurrentType = oModel.getProperty("/inputType");

//             if (sCurrentType === "Password") {
//                 oModel.setProperty("/inputType", "Text");
//                 oModel.setProperty("/buttonText", "Hide Password");
//             } else {
//                 oModel.setProperty("/inputType", "Password");
//                 oModel.setProperty("/buttonText", "Show Password");
//             }
//         }
//     });
// });

//options 

// sap.ui.define([
//     "sap/ui/core/mvc/Controller",
//     "sap/m/MessageToast"
// ], function (Controller, MessageToast) {
//     "use strict";

//     return Controller.extend("demo.pro.project8.controller.App", {

//         onSelectionChange: function (oEvent) {
//             var oSelectedItem = oEvent.getParameter("selectedItem");
//             var sText = oSelectedItem.getText();

//             MessageToast.show("Selected: " + sText);
//         }

//     });
// });

// sap.ui.define([
//     "sap/ui/core/mvc/Controller",
//     "sap/ui/model/json/JSONModel",
//     "sap/m/MessageToast"
// ], function (Controller, JSONModel, MessageToast) {
//     "use strict";

//     return Controller.extend("demo.pro.project8.controller.App", {
//         onInit: function () {
//             var oModel = new JSONModel({
//                 selectedKey: "2",
//                 dropdownItems: [
//                     { key: "1", text: "Option 1" },
//                     { key: "2", text: "Option 2" },
//                     { key: "3", text: "Option 3" }
//                 ]
//             });

//             this.getView().setModel(oModel);
//         },

//         onSelectionChange: function (oEvent) {
//             var sSelectedKey = oEvent.getSource().getSelectedKey();
//             var sSelectedText = oEvent.getParameter("selectedItem").getText();

//             MessageToast.show("Selected: " + sSelectedText + " (" + sSelectedKey + ")");
//         }
//     });
// });
// sap.ui.define([
//     "sap/ui/core/mvc/Controller",
//     "sap/ui/model/json/JSONModel"
// ], function (Controller, JSONModel) {
//     "use strict";

//     return Controller.extend("demo.pro.project8.controller.App", {

//         onInit: function () {
//             var oModel = new JSONModel({
//                 isVisible: false
//             });
//             this.getView().setModel(oModel);
//         },

//         onToggle: function (oEvent) {
//             var bSelected = oEvent.getParameter("selected");
//             this.getView().getModel().setProperty("/isVisible", bSelected);
//         }

//     });
// });
// sap.ui.define([
//     "sap/ui/core/mvc/Controller",
//     "sap/ui/model/json/JSONModel",
//     "sap/ui/core/ValueState"
// ], function (Controller, JSONModel, ValueState) {
//     "use strict";

//     return Controller.extend("demo.pro.project8.controller.App", {

//         onInit: function () {
//             var oModel = new JSONModel({
//                 name: ""
//             });
//             this.getView().setModel(oModel);
//         },

//         onLiveChange: function (oEvent) {
//             var sValue = (oEvent.getParameter("value") || "").trim();
//             var oInput = this.byId("nameInput");

//             if (!sValue) {
//                 oInput.setValueState(ValueState.Error);
//                 oInput.setValueStateText("This field is required");
//             } else {
//                 oInput.setValueState(ValueState.Success);
//                 oInput.setValueStateText("Valid input");
//             }
//         }

//     });
// });

// sap.ui.define([
//     "sap/ui/core/mvc/Controller",
//     "sap/ui/model/json/JSONModel",
//     "sap/ui/core/ValueState"
// ], function (Controller, JSONModel, ValueState) {
//     "use strict";

//     return Controller.extend("demo.pro.project8.controller.App", {

//         onInit: function () {
//             var oModel = new JSONModel({
//                 value: ""
//             });
//             this.getView().setModel(oModel);
//         },

//         onLiveChange: function (oEvent) {
//             var sValue = (oEvent.getParameter("value") || "").trim();
//             var oInput = this.byId("inputField");

//             if (!sValue) {
//                 oInput.setValueState(ValueState.None);
//                 oInput.setValueStateText("");
//             } else if (sValue.length < 5) {
//                 oInput.setValueState(ValueState.Error);
//                 oInput.setValueStateText("Minimum 5 characters required");
//             } else {
//                 oInput.setValueState(ValueState.Success);
//                 oInput.setValueStateText("Valid input");
//             }
//         }

//     });
// });
// sap.ui.define([
//     "sap/ui/core/mvc/Controller",
//     "sap/ui/model/json/JSONModel",
//     "sap/ui/core/ValueState",
//     "sap/m/MessageToast"
// ], function (Controller, JSONModel, ValueState, MessageToast) {
//     "use strict";

//     return Controller.extend("demo.pro.project8.controller.App", {

//         onInit: function () {
//             var oModel = new JSONModel({
//                 name: "",
//                 email: ""
//             });
//             this.getView().setModel(oModel);
//         },

//         onValidate: function () {
//             var oNameInput = this.byId("nameInput");
//             var oEmailInput = this.byId("emailInput");

//             var sName = (oNameInput.getValue() || "").trim();
//             var sEmail = (oEmailInput.getValue() || "").trim();

//             var bValid = true;
//             var bEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(sEmail);

//             if (!sName) {
//                 oNameInput.setValueState(ValueState.Error);
//                 oNameInput.setValueStateText("Name is required");
//                 bValid = false;
//             } else {
//                 oNameInput.setValueState(ValueState.Success);
//                 oNameInput.setValueStateText("Valid name");
//             }

//             if (!sEmail) {
//                 oEmailInput.setValueState(ValueState.Error);
//                 oEmailInput.setValueStateText("Email is required");
//                 bValid = false;
//             } else if (!bEmailValid) {
//                 oEmailInput.setValueState(ValueState.Error);
//                 oEmailInput.setValueStateText("Enter a valid email");
//                 bValid = false;
//             } else {
//                 oEmailInput.setValueState(ValueState.Success);
//                 oEmailInput.setValueStateText("Valid email");
//             }

//             if (bValid) {
//                 MessageToast.show("All fields are valid");
//             }
//         }

//     });
// });

// sap.ui.define([
//     "sap/ui/core/mvc/Controller",
//     "sap/ui/model/json/JSONModel",
//     "sap/ui/core/ValueState",
//     "sap/m/MessageToast",
//     "sap/m/MessageBox"
// ], function (Controller, JSONModel, ValueState, MessageToast, MessageBox) {
//     "use strict";

//     return Controller.extend("demo.pro.project8.controller.App", {

//         onInit: function () {
//             var oModel = new JSONModel({
//                 name: "",
//                 email: ""
//             });
//             this.getView().setModel(oModel);
//         },

//         onInputChange: function (oEvent) {
//             var oInput = oEvent.getSource();
//             oInput.setValueState(ValueState.None);
//             oInput.setValueStateText("");
//         },

//         onValidate: function () {
//             var oNameInput = this.byId("nameInput");
//             var oEmailInput = this.byId("emailInput");

//             var sName = (oNameInput.getValue() || "").trim();
//             var sEmail = (oEmailInput.getValue() || "").trim();
//             var bEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(sEmail);
//             var bValid = true;

//             oNameInput.setValueState(ValueState.None);
//             oNameInput.setValueStateText("");
//             oEmailInput.setValueState(ValueState.None);
//             oEmailInput.setValueStateText("");

//             if (!sName) {
//                 oNameInput.setValueState(ValueState.Error);
//                 oNameInput.setValueStateText("Name is required");
//                 bValid = false;
//             } else {
//                 oNameInput.setValueState(ValueState.Success);
//                 oNameInput.setValueStateText("Valid name");
//             }

//             if (!sEmail) {
//                 oEmailInput.setValueState(ValueState.Error);
//                 oEmailInput.setValueStateText("Email is required");
//                 bValid = false;
//             } else if (!bEmailValid) {
//                 oEmailInput.setValueState(ValueState.Error);
//                 oEmailInput.setValueStateText("Enter a valid email");
//                 bValid = false;
//             } else {
//                 oEmailInput.setValueState(ValueState.Success);
//                 oEmailInput.setValueStateText("Valid email");
//             }

//             if (!bValid) {
//                 if (!sName) {
//                     oNameInput.focus();
//                 } else {
//                     oEmailInput.focus();
//                 }
//                 MessageBox.error("Please fix the highlighted fields.");
//                 return;
//             }

//             MessageToast.show("All fields are valid");
//         }

//     });
// });

// sap.ui.define([
//     "sap/ui/core/mvc/Controller"
// ], function (Controller) {
//     "use strict";

//     return Controller.extend("demo.pro.project8.controller.App", {
//         onPressBusyButton: function () {
//             var oButton = this.byId("busyBtn");

//             oButton.setBusy(true);
//             oButton.setEnabled(false);

//             setTimeout(function () {
//                 oButton.setBusy(false);
//                 oButton.setEnabled(true);
//             }, 3000);
//         }
//     });
// });

// sap.ui.define([
//     "sap/ui/core/mvc/Controller"
// ], function (Controller) {
//     "use strict";

//     return Controller.extend("demo.pro.project8.controller.App", {
//         onLoadData: function () {
//             var oPage = this.byId("page");

//             // Disable entire UI with busy state
//             oPage.setBusy(true);

//             // Simulate API call
//             setTimeout(function () {
//                 oPage.setBusy(false);
//             }, 3000);
//         }
//     });
// });

// sap.ui.define([
//     "sap/ui/core/mvc/Controller",
//     "sap/m/MessageToast"
// ], function (Controller, MessageToast) {
//     "use strict";

//     return Controller.extend("demo.pro.project8.controller.App", {
//         onCopyText: function () {
//             var sText = this.byId("inputText").getValue();

//             if (navigator.clipboard) {
//                 navigator.clipboard.writeText(sText).then(function () {
//                     MessageToast.show("Copied to clipboard");
//                 }).catch(function () {
//                     MessageToast.show("Copy failed");
//                 });
//             } else {
//                 // Fallback
//                 var oInput = this.byId("inputText");
//                 oInput.$().find("input").select();
//                 document.execCommand("copy");
//                 MessageToast.show("Copied to clipboard");
//             }
//         }
//     });
// });


// sap.ui.define([
//     "sap/ui/core/mvc/Controller",
//     "sap/ui/core/format/NumberFormat"
// ], function (Controller, NumberFormat) {
//     "use strict";

//     return Controller.extend("demo.pro.project8.controller.App", {
//         onShowAmount: function () {
//             var oText = this.byId("currencyText");

//             var fAmount = 12345.67;

//             var oCurrencyFormatter = NumberFormat.getCurrencyInstance({
//                 currencyCode: true
//             });

//             var sFormatted = oCurrencyFormatter.format(fAmount, "INR");

//             oText.setText(sFormatted);
//         }
//     });
// });

// sap.ui.define([
//     "sap/ui/core/mvc/Controller",
//     "sap/ui/model/json/JSONModel",
//     "sap/ui/core/ValueState",
//     "sap/m/MessageToast"
// ], function (Controller, JSONModel, ValueState, MessageToast) {
//     "use strict";

//     return Controller.extend("demo.practo.practo.controller.View1", {

//         onInit: function () {
//             var oModel = new JSONModel({
//                 name: "",
//                 sName: "",
//                 email: ""
//             });
//             this.getView().setModel(oModel);
//         },

//         onValidate: function () {
//             var oNameInput = this.byId("nameInput");
//             var oEmailInput = this.byId("emailInput");

//             var sName = (oNameInput.getValue() || "").trim();
//             var sEmail = (oEmailInput.getValue() || "").trim();

//             var bValid = true;
//             var bEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(sEmail);

//             if (!sName) {
//                 oNameInput.setValueState(ValueState.Error);
//                 oNameInput.setValueStateText("Name is required");
//                 bValid = false;
//             } else {
//                 oNameInput.setValueState(ValueState.Success);
//                 oNameInput.setValueStateText("Valid name");
//             }

//             if (!sEmail) {
//                 oEmailInput.setValueState(ValueState.Error);
//                 oEmailInput.setValueStateText("Email is required");
//                 bValid = false;
//             } else if (!bEmailValid) {
//                 oEmailInput.setValueState(ValueState.Error);
//                 oEmailInput.setValueStateText("Enter a valid email");
//                 bValid = false;
//             } else {
//                 oEmailInput.setValueState(ValueState.Success);
//                 oEmailInput.setValueStateText("Valid email");
//             }

//             if (bValid) {
//                 MessageToast.show("All fields are valid");
//             }
//         }

//     });
// });

sap.ui.define([
"sap/ui/core/mvc/Controller",
"sap/m/MessageToast",
"sap/m/MessageBox"
], function (Controller, MessageToast, MessageBox) {
"use strict";
return Controller.extend("demo.pro.project8.controller.App", {
onSubmit: function () {
var view = this.getView();
var name = view.byId("nameField");
var surname = view.byId("surnameField");
var mobile = view.byId("mobileField");
var email = view.byId("emailField");
var gender = view.byId("genderField");
var address = view.byId("addressField");
var country = view.byId("countryField");
var valid = true;
// Helper for setting error state
function setError(control, condition, message) {
if (condition) {
control.setValueState("Error");
control.setValueStateText(message);
valid = false;
control.setValueState("None");
}
}
// Validations
setError(name, !name.getValue(), "Name is required");
setError(surname, !surname.getValue(), "Surname is required");
setError(mobile, !mobile.getValue(), "Mobile number is required");
setError(address, !address.getValue(), "Address is required");
// Email validation
var emailValue = email.getValue();
var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
setError(email, !emailRegex.test(emailValue), "Enter a valid email");
// Country validation
if (!country.getSelectedItem()) {
country.setValueState("Error");
country.setValueStateText("Select country");
valid = false;
country.setValueState("None");
}
// Gender validation
if (!gender.getSelectedItem()) {
gender.setValueState("Error");
gender.setValueStateText("Select gender");
valid = false;
gender.setValueState("None");
}
if (!valid) {
MessageToast.show("Please correct the errors");
return;
}
MessageBox.success("Form submitted successfully");
}
});
});