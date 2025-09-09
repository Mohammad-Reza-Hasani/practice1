let rad_user_status = $("#rad_user_status"),
    txt_national_code = $("#txt_national_code"),
    txt_full_name = $("#txt_full_name"),
    txt_father_name = $("#txt_father_name"),
    dat_birthday = $("#dat_birthday"),
    txt_birth_certification_code = $("#txt_birth_certification_code"),
    txt_birth_city = $("#txt_birth_city"),
    txt_phone = $("#txt_phone"),
    txt_mobile = $("#txt_mobile"),
    rad_gender = $("#rad_gender"),
    txt_agent_national_code = $("#txt_agent_national_code"),
    txt_agent_full_name = $("#txt_agent_full_name"),
    txt_agent_phone = $("#txt_agent_phone"),
    txt_agent_mobile = $("#txt_agent_mobile"),
    // lbl_property_information = $("#lbl_property_information"),
    txt_postal_code = $("#txt_postal_code"),
    drp_province = $("#drp_province"),
    txt_address = $("#txt_address"),
    validate_form = $("#29876214668bb5be6979ae6067634693"),
    design_form = $("#69584095668bb5bdb7e4ed7021342943"),
    check_information_form = $("#66855541568bb5a4a2e79b2078999005")


getUserProperty();
validateUserProperty();


rad_user_status.setOnchange(function (newValue, oldValue) {


    console.log(newValue);
    if (newValue == 1) {
        console.log("حقیقی");
        getUserProperty();
        validateUserProperty()



    } else if (newValue == 0) {
        console.log("حقوقی");
        getAgentProperty();
        validateAgentProperty()

    }

})





function validateUserProperty() {

    // Enable User Validation
    txt_national_code.enableValidation();
    txt_full_name.enableValidation();
    txt_mobile.enableValidation();

    // Disable Agent Validation
    txt_agent_national_code.disableValidation();
    txt_agent_full_name.disableValidation();
    txt_agent_mobile.disableValidation();

}

function validateAgentProperty() {

    // Disable User Validation
    txt_national_code.disableValidation();
    txt_full_name.disableValidation();
    txt_mobile.disableValidation();

    // Enable Agent Validation
    txt_agent_national_code.enableValidation();
    txt_agent_full_name.enableValidation();
    txt_agent_mobile.enableValidation();

}


function getUserProperty() {

    // User Property
    txt_national_code.show();
    txt_full_name.show();
    txt_father_name.show();
    dat_birthday.show();
    txt_birth_certification_code.show();
    txt_birth_city.show();
    txt_phone.show();
    txt_mobile.show();
    rad_gender.show();


    // Agent Property
    txt_agent_national_code.hide()
    txt_agent_full_name.hide();
    txt_agent_mobile.hide();
    txt_agent_phone.hide();

}

function getAgentProperty() {

    // User Property
    txt_national_code.hide();
    txt_full_name.hide();
    txt_father_name.hide();
    dat_birthday.hide();
    txt_birth_certification_code.hide();
    txt_birth_city.hide();
    txt_phone.hide();
    txt_mobile.hide();
    rad_gender.hide();


    // Agent Property
    txt_agent_national_code.show();
    txt_agent_full_name.show();
    txt_agent_mobile.show();
    txt_agent_phone.show();

}




validate_form.hide();
design_form.hide();


check_information_form.setOnSubmit(function () {
    console.log("return true");
    
    return true;

});