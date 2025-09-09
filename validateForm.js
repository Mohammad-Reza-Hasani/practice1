
let isValidNationalCode = false;
let isUniqueUser = false;
let register_form = $("#18358455968bb55ceaffcf4044138048");


txt_national_code.setOnchange(function (newValue, oldValue) {
    console.log(newValue)
    isValidNationalCode = checkNationalCodeFormat(newValue)
    if (!isValidNationalCode)
        alert("فرمت کد ملی وارد شده صحیح نیست.")
    else if (isValidNationalCode) {
        sendAjaxRequest(newValue)
        checkDuplicateUser(newValue)
            .then(response => {
                if (response.result) {
                    alert("کاربری با کد ملی وارد شده وجود دارد");
                    isUniqueUser = false;
                } else {
                    //               alert("کاربر یافت نشد ❌");
                    isUniqueUser = true
                }
            })
            .catch(error => {
                console.error("خطا در درخواست:", error);
            });
    }
})

txt_agent_national_code.setOnchange(function (newValue, oldValue) {
    console.log(newValue)
    isValidNationalCode = checkNationalCodeFormat(newValue)
    if (!isValidNationalCode)
        alert("فرمت کد ملی وارد شده صحیح نیست.")
    else if (isValidNationalCode) {
        sendAjaxRequest(newValue)
        checkDuplicateUser(newValue)
            .then(response => {
                if (response.result) {
                    alert("کاربری با کد ملی وارد شده وجود دارد");
                    isUniqueUser = false;
                } else {
                    // alert("کاربر یافت نشد ❌");
                    isUniqueUser = true
                }
            })
            .catch(error => {
                console.error("خطا در درخواست:", error);
            });
    }
})


register_form.setOnSubmit(function () {

    console.log("valid code " + isValidNationalCode)
    console.log("unique user " + isUniqueUser)

    if (!isValidNationalCode) {
        alert("فرمت کد ملی وارد شده صحیح نیست.")
        return false;
    }

    else if (!isUniqueUser) {
        alert("کاربری با کد ملی وارد شده وجود دارد")
        return false;
    }

    else if (isValidNationalCode && isUniqueUser) {
        return true;
    }

});


function checkNationalCodeFormat(nationalCode) {

    let allDigitEqual = ["0000000000", "1111111111", "2222222222", "3333333333", "4444444444", "5555555555", "6666666666", "7777777777", "8888888888", "9999999999"];
    let codeMelliPattern = /^([0-9]{10})+$/;
    if (allDigitEqual.indexOf(nationalCode) != -1 || !codeMelliPattern.test(nationalCode)) {
        return false;
    }
    let chArray = Array.from(nationalCode);
    let num0 = parseInt(chArray[0]) * 10;
    let num2 = parseInt(chArray[1]) * 9;
    let num3 = parseInt(chArray[2]) * 8;
    let num4 = parseInt(chArray[3]) * 7;
    let num5 = parseInt(chArray[4]) * 6;
    let num6 = parseInt(chArray[5]) * 5;
    let num7 = parseInt(chArray[6]) * 4;
    let num8 = parseInt(chArray[7]) * 3;
    let num9 = parseInt(chArray[8]) * 2;
    let a = parseInt(chArray[9]);
    let b = (((((((num0 + num2) + num3) + num4) + num5) + num6) + num7) + num8) + num9;
    let c = b % 11;
    return (((c < 2) && (a == c)) || ((c >= 2) && ((11 - c) == a)));

}



function sendAjaxRequest(nationalID) {

    console.log(nationalID);
    let dataInfo = {
        national_id: nationalID,
        postal_code: "427115121"
    };

    $.ajax({
        url: window.location,
        type: "POST",
        data: JSON.stringify({ act: "checkUserExists", dataInfo: dataInfo }),
        contentType: "application/json",
        dataType: "json",
        success: function (data) {
            console.log('success of allAjaxFun:', data);
        },
        error: function (xhr, status, error) {
            console.error("Error loading data: " + error);
            console.log("Response:", xhr.responseText);
        }
    });
}




function checkDuplicateUser(nationalID) {
    console.log(nationalID);

    let data = {
        "national_code": nationalID
    };
    return new Promise((resolve, reject) => {

        $.ajax({
            url: "http://localhost:81/sysworkflow/en/neoclassic/68086629668bb528f9e7b21097425121/check_user_data.php",
            type: "POST",
            contentType: "application/json",
            data: JSON.stringify(data),

            success: function (response) {
                console.log("Trigger executed:", response);
                resolve(response);
            },
            error: function (xhr, status, error) {
                console.error("Request failed. Status:", status, "Error:", error);
                reject(error);
            }
        });

    })

}