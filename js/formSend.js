"use strict"
document.addEventListener('DOMContentLoaded', function () {
    const popupBtn = document.querySelector('.header-form-banner .popup-btn');
    const popupBtnContacts = document.querySelector('.contacts .popup-btn');
    const popup = document.querySelector('.header-modal-form');
    const popupContacts = document.querySelector('.contacts-modal-form');
    const popupClose = document.querySelector('.header-modal-form .close-popup-button');
    const popupCloseContacts = document.querySelector('.contacts-modal-form .close-popup-button');

    popupBtn.addEventListener('click', function () {
        popup.classList.remove('hide');
        popup.classList.add('popup-shown');
    });

    popupBtnContacts.addEventListener('click', function () {
        popupContacts.classList.remove('hide');
        popupContacts.classList.add('popup-shown');
    });

    popupClose.addEventListener('click', function () {
        popup.classList.remove('popup-shown');
        popup.classList.add('hide');
    });

    popupCloseContacts.addEventListener('click', function () {
        popupContacts.classList.remove('popup-shown');
        popupContacts.classList.add('hide');
    });

    const form = document.getElementById('popup-form');
    form.addEventListener('submit', formSend);

    let isSending = false;

    async function formSend(e) {
        e.preventDefault();
        // console.log(this);

        if (isSending) return;

        let error = formValidate(this);
        if (error !== 0) return;

        isSending = true;
        let formData = new FormData(this);
        const data = {
            name: formData.get('name'),
            phone: formData.get('phone'),
            comment: formData.get('comment')
        };

        form.classList.add('sending');
        try {
            let response = await fetch('http://localhost:3001/send-order', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(data)
            });
            if (response.ok) {
                popup.classList.remove('popup-shown');
                form.reset();
                form.classList.remove('sending');
            }
            else {
                console.log('response ' + response.status);
                form.classList.remove('sending');
            }
        }
        catch (error) {
            console.error(error);
            form.classList.remove('sending');
        }
        finally {
            isSending = false;
            popup.classList.remove('popup-shown');
            popup.classList.add('hide');
        }
    }

    const formContacts = document.getElementById('popup-form-contacts');
    formContacts.addEventListener('submit', formSend);

    function formValidate(form) {
        const idForm = form.id;
        let error = 0;
        const str = '#' + idForm + ' .required';
        let formReq = document.querySelectorAll(str);
        for (let index = 0; index < formReq.length; index++) {
            const input = formReq[index];
            formRemoveError(input);
            if (input.value === '') {
                formAddError(input);
                error++;
            }

            else if (input.classList.contains('name')) {
                if (nameValidate(input)) {
                    formAddError(input);
                    error++;
                }
            }

            // else if (input.classList.contains('email')) {
            //     if (emailValidate(input)) {
            //         formAddError(input);
            //         error++;
            //     }
            // }
            else if (input.classList.contains('mob')) {
                if (!phoneValidate(input)) {
                    formAddError(input);
                    error++;
                }
            }
        }
        return error;
    }

    function formAddError(input) {
        input.parentElement.classList.add('error');
        input.classList.add('error');
    }

    function formRemoveError(input) {
        input.parentElement.classList.remove('error');
        input.classList.remove('error');
    }

    function nameValidate(input) {
        let inputStr = input.value;
        return inputStr.match(/[0-9]/) != null;
    }

    // function emailValidate(input) {
    //     return !/^([a-z0-9_-]+\.)*[a-z0-9_-]+@[a-z0-9_-]+(\.[a-z0-9_-]+)*\.[a-z]{2,6}$/.test(input.value);
    // }

    function phoneValidate(input) {
        let inputStr = input.value;
        inputStr = inputStr.replace(/[\s\-\(\)]/g, '');
        return inputStr.match(/^((\+3?)?8)?0\d{9}$/) != null;
    }
})