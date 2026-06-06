<template>
<div class="container">

    <div class="symbol grid_item">
        <div class="logo">
            <img src="https://d1t11jpd823i7r.cloudfront.net/roleplay/logo.svg" width="148.6" height="40" alt="ELSA AI">
        </div>
        <img class="bg-child desktop_only" alt="" src="https://d1t11jpd823i7r.cloudfront.net/roleplay/symbol-bg-dk.svg" width="616" height="506">
        <img class="bg-child mobile_only" alt="" src="https://d1t11jpd823i7r.cloudfront.net/roleplay/symbol-bg-added-2.svg" width="911" height="265">
        <h1 class="title text_center">Your Personal English AI Tutor</h1>
        <p class="description text_center">Sign up now to get early access to ELSA’s latest feature. Real conversations, real scenarios, real progress.</p>
        <div class="symbol_image">
            <img class="first-child" alt="" src="https://d1t11jpd823i7r.cloudfront.net/roleplay/visual-2.gif" width="528" height="135">
            <div class="last-child-shadow"></div>
            <img class="last-child"  alt="ELSA AI" src=" https://d1t11jpd823i7r.cloudfront.net/roleplay/symbol-AI-10.png" width="408" height="408">
        </div>
    </div>

    <div id="register-form" class="register grid_item">
        <div>
            <div class="register__tab-nav">
                <div class="register__tab-nav__bg">
                    <div class="register__tab-nav__bg1"></div>
                    <div class="register__tab-nav__bg2"></div>
                </div>
                <div class="register__tab-bg new active" onclick="active_this_tab('new');">
                    <div class="">I am new to ELSA</div>
                </div>

                <div class="register__tab-bg old" onclick="active_this_tab('old');">
                    <div class="">I already have an account</div>
                </div>
            </div>
            <div class="register__tab-content">
                <div id="register__tab-content__corner" class="corner right"></div>
                <div class="register__tab-item new active">
                    <div class="register__tab-item__title">
                        <h2>Join the waitlist</h2>
                        <img width="94" height="32" src="https://d1t11jpd823i7r.cloudfront.net/roleplay/elsa_logo.svg">
                    </div>
                    <div class="register__tab-item__instruction email active" onclick="active_this_form('email');">
                        <div class="line"></div>
                        <span>Use <b>Email Address</b></span>
                        <div class="icon"></div>
                        <div class="line"></div>
                    </div>
                    <div class="register__tab-item__form email active">
                        <label for="email">Email</label>
                        <input id="signup_email" type="text" name="email">
                        <p id="signup_email_validation" class="validation display-none">
                            Enter in the format: name@examples.com
                        </p>
                        <label for="password">Password</label>
                        <input id="signup_password" type="password" name="password">
                        <p id="signup_password_validation" class="validation display-none">At least 1 number, 1 uppercase and lowercase letter, 8 characters or more
                        </p>
                        <label for="password2">Confirm Your Password</label>
                        <input id="signup_password2" type="password" name="password2">
                        <p id="signup_password2_validation" class="validation display-none">Should match the above password</p>
                        <p id="email_signup_error" class="submit-error display-none"></p>
                        <button id="signup_button" class="form-button">Sign up now</button>
                    </div>

                    <div class="register__tab-item__instruction social" onclick="active_this_form('social');">
                        <div class="line"></div>
                        <span>Or Use  <b>Social</b></span>
                        <div class="icon"></div>
                        <div class="line"></div>
                    </div>
                    <div class="register__tab-item__form social">
                        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <g id="shield-tick">
                        <path id="Icon" d="M7.49998 9.58333L9.16665 11.25L12.9166 7.49999M16.6666 9.99999C16.6666 14.0904 12.205 17.0653 10.5816 18.0124C10.3971 18.12 10.3049 18.1738 10.1747 18.2018C10.0737 18.2234 9.92628 18.2234 9.82525 18.2018C9.69506 18.1738 9.60281 18.12 9.41832 18.0124C7.79495 17.0653 3.33331 14.0904 3.33331 9.99999V6.01466C3.33331 5.3484 3.33331 5.01527 3.44228 4.72891C3.53854 4.47594 3.69497 4.25023 3.89803 4.07127C4.12789 3.86869 4.43981 3.75172 5.06365 3.51778L9.53181 1.84222C9.70506 1.77725 9.79168 1.74477 9.8808 1.73189C9.95984 1.72047 10.0401 1.72047 10.1192 1.73189C10.2083 1.74477 10.2949 1.77725 10.4681 1.84222L14.9363 3.51778C15.5601 3.75172 15.8721 3.86869 16.1019 4.07127C16.305 4.25023 16.4614 4.47594 16.5577 4.72891C16.6666 5.01527 16.6666 5.3484 16.6666 6.01466V9.99999Z" stroke="#3CADFF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                        </g>
                        </svg>
                        <p class="form-notice">To secure your registration,<br>remember to share your email with us in the next step.</p>
                        <button id="fb_signup_button"  class="facebook_button"><img width="23" height="24" src="https://d1t11jpd823i7r.cloudfront.net/roleplay/facebook_icon.svg" alt="">Join with Facebook</button>
                        <p id="fb_signup_error" class="submit-error display-none"></p>
                        <button id="apple_signup_button" class="apple_button"><img  width="20" height="24" src="https://d1t11jpd823i7r.cloudfront.net/roleplay/apple_icon.svg" alt="">Join with Apple</button>
                        <p id="apple_signup_error" class="submit-error display-none"></p>
                    </div>
                    <p class="notice">By continuing, you agree to ELSA’s <a href="/en/terms" target="_blank">Terms of Use</a> and <a href="/en/privacy" target="_blank">Privacy Policy</a></p>
                </div>
                <div class="register__tab-item old">
                    <div class="register__tab-item__title">
                        <h2>Join the waitlist</h2>
                        <img width="94" height="32" src="https://d1t11jpd823i7r.cloudfront.net/roleplay/elsa_logo.svg">
                    </div>
                    <div class="register__tab-item__instruction email active" onclick="active_this_form('email');">
                        <div class="line"></div>
                        <span>Use <b>Email Address</b></span>
                        <div class="icon"></div>
                        <div class="line"></div>
                    </div>
                    <div class="register__tab-item__form email active">
                        <label for="email">Email</label>
                        <input id="login_email" type="text" name="email">
                        <label for="password">Password</label>
                        <input id="login_password" type="password" name="password">
                        <p id="email_login_error" class="submit-error display-none"></p>
                        <p onclick="forgotPassword();">Forgot your password?</p>
                        <p onclick="DontRememberAccount();">Don't remember your account?</p>
                        <button id="login_button" class="form-button">Login</button>
                    </div>

                    <div class="register__tab-item__instruction social" onclick="active_this_form('social');">
                        <div class="line"></div>
                        <span>Or Use <b>Social</b></span>
                        <div class="icon"></div>
                        <div class="line"></div>
                    </div>
                    <div class="register__tab-item__form social">
                        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <g id="shield-tick">
                        <path id="Icon" d="M7.49998 9.58333L9.16665 11.25L12.9166 7.49999M16.6666 9.99999C16.6666 14.0904 12.205 17.0653 10.5816 18.0124C10.3971 18.12 10.3049 18.1738 10.1747 18.2018C10.0737 18.2234 9.92628 18.2234 9.82525 18.2018C9.69506 18.1738 9.60281 18.12 9.41832 18.0124C7.79495 17.0653 3.33331 14.0904 3.33331 9.99999V6.01466C3.33331 5.3484 3.33331 5.01527 3.44228 4.72891C3.53854 4.47594 3.69497 4.25023 3.89803 4.07127C4.12789 3.86869 4.43981 3.75172 5.06365 3.51778L9.53181 1.84222C9.70506 1.77725 9.79168 1.74477 9.8808 1.73189C9.95984 1.72047 10.0401 1.72047 10.1192 1.73189C10.2083 1.74477 10.2949 1.77725 10.4681 1.84222L14.9363 3.51778C15.5601 3.75172 15.8721 3.86869 16.1019 4.07127C16.305 4.25023 16.4614 4.47594 16.5577 4.72891C16.6666 5.01527 16.6666 5.3484 16.6666 6.01466V9.99999Z" stroke="#3CADFF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                        </g>
                        </svg>
                        <p class="form-notice">To secure your registration,<br>remember to share your email with us in the next step.</p>
                        <button id="fb_login_button" class="facebook_button"><img width="23" height="24" src="https://d1t11jpd823i7r.cloudfront.net/roleplay/facebook_icon.svg" alt="">Join with Facebook</button>
                        <p id="fb_login_error" class="submit-error display-none"></p>
                        <button id="apple_login_button" class="apple_button"><img  width="20" height="24" src="https://d1t11jpd823i7r.cloudfront.net/roleplay/apple_icon.svg" alt="">Join with Apple</button>
                        <p id="apple_login_error" class="submit-error display-none"></p>
                    </div>
                    <p class="notice">By continuing, you agree to ELSA’s <a href="/en/terms" target="_blank">Terms of Use</a> and <a href="/en/privacy" target="_blank">Privacy Policy</a></p>
                </div>
            </div>
        </div>
    </div>
    <div class="mouse" onclick="document.getElementById('scroll-down').scrollIntoView({ behavior: 'smooth'});">
        <img  alt=""  class="text_center" width="32" height="32" src="https://d1t11jpd823i7r.cloudfront.net/roleplay/arrow-circle-down.svg">
        <p class="mouse_text text_center">See more</p>
    </div>

    <h2 id="scroll-down" class="explaination text_center">How do I get early access?</h2>
    <div class="step step_1 grid_item">
        <img src="https://d1t11jpd823i7r.cloudfront.net/roleplay/step1.svg" width="56" height="56" alt="" />
        <h2>STEP 1</h2>
        <p>Use your ELSA account to register. If you don’t have one, create an account.</p>
    </div>
    <div class="step step_2 grid_item">
        <img src="https://d1t11jpd823i7r.cloudfront.net/roleplay/step2.svg" width="56" height="56" alt="" />
        <h2 class="has_line">STEP 2</h2>
        <p>Once registered, download the ELSA Speak app and log in using the same credentials.</p>
    </div>
    <div class="step step_3 grid_item">
        <img src=" https://d1t11jpd823i7r.cloudfront.net/roleplay/step3.svg" width="56" height="56" alt="" />
        <h2 class="has_line">STEP 3</h2>
        <p>Want to skip the line? Invite your friends and family to join the waitlist using the link below.</p>
        <div>
            <p id="referal-url">elsaspeak.com/johndoe</p>
            <a onclick="copyReferalLink()" class="copy-btn">COPY</a>
        </div>
        <div class="copy-success hidden">
            <img class="check-icon"  alt="ELSA AI" src="https://d1t11jpd823i7r.cloudfront.net/roleplay/check.svg">
            <p>Copied to Clipboard</p>
        </div>
    </div>
    <div class="introducing grid_item">
        <h2>Introducing <span class="">ELSA AI -<br>a voice-enabled, conversation tutor</span> powered by Generative AI</h2>
        <p class="first-child">Practice free speech in conversations that mimic real-life interactions, and get instant, personalized, and detailed feedback to rapidly improve your English communication skills!</p>
        <!-- <img class="visual" alt=""  src="https://d1t11jpd823i7r.cloudfront.net/roleplay/roleplay_sound_visual.svg" width="454" height="32"> -->
        <!-- <p class="second-child">ELSA AI features:</p> -->
        <img class="feature-image" src="https://d1t11jpd823i7r.cloudfront.net/roleplay/feature-m-2.svg" alt="" width="366" height="172">
        <button class="cta-button" onclick="active_this_tab('new');document.getElementById('register-form').scrollIntoView({ behavior: 'smooth'});">Sign up to try it for FREE</button>
    </div>
    <div class="chat_sample grid_item">
        <img class="intro-image" width="529" height="506" src="https://d1t11jpd823i7r.cloudfront.net/roleplay/intro-image-2.svg" alt="ELSA">
    </div>
    <div class="mouse-up" onclick="document.getElementById('register-form').scrollIntoView({ behavior: 'smooth'});">
        <img  alt=""  class="text_center" width="32" height="32" src="https://d1t11jpd823i7r.cloudfront.net/roleplay/arrow-circle-up.svg">
        <p class="mouse_text text_center">Go up to register</p>
    </div>
    <p class="download__text text_center">Speak English confidently with ELSA AI today</p>
    <div class="qrcode-grid grid_item">
        <p>Scan the QR code to download the app</p>
        <div id="QRcode" class="QRcode">
            <div id="qr-loader"></div>
            <img id ="qr-img" src="https://d1t11jpd823i7r.cloudfront.net/roleplay/AITutorEarlyAccess_PageFooter.png" width="100%" height="100%" alt="">
        </div>
    </div>
    <a id="ios_link" href="https://elsaspeak.onelink.me/rEuf/osnj2p04" class="footer_appstore hidden download__android">
        <img src="https://d1t11jpd823i7r.cloudfront.net/roleplay/Appstore.svg" width="187" height="64" alt="Appstore">
    </a>
    <a id="android_link" href="https://elsaspeak.onelink.me/rEuf/osnj2p04" class="footer_playstore hidden download__android">
        <img src="https://d1t11jpd823i7r.cloudfront.net/roleplay/GooglePlay.svg" width="207" height="64" alt="GooglePlay">
    </a>
    <p class="copyright text_center">© 2023 ELSA. All Rights Reserved  |  <a href="/privacy" target="_blank">Privacy</a></p>
</div>
<script type="text/javascript">this.platform=window.navigator.userAgent;platform.includes('Android')?document.querySelector('.footer_playstore').classList.remove('hidden'):'';platform.includes('iPhone')?document.querySelector('.footer_appstore').classList.remove('hidden'):'';</script>

<div id="dialog-cover" class="display-none">
    <dialog id="ask_for_email_popup" class="elsa-modal display-none">
        <div>
            <h1>Hey there 👋<br> We need your email</h1>
            <p>We'll need an email address to notify you that<br> your early access has been granted. Don’t miss out!</p>
            <form>
                <input id="email_ask" type="text" name="email_ask" placeholder="Enter your email">
                <p id="email_ask_validation" class="validation display-none">
                    Enter in the format: name@examples.com
                </p>
                <p id="email_popup_error" class="submit-error display-none">Error</p>
                <button type="" class="primary" onclick="register(event);">Submit</button>
                <button type="" class="second" onclick="closePopup(event);">Cancel</button>
            </form>
        </div>
    </dialog>
    <dialog id="forgot_password_popup" class="elsa-modal forgot-password display-none">
        <a href="#0" class="close_button" onclick="closeForgotPasswordPopup(event);">
            <img src="https://d1t11jpd823i7r.cloudfront.net/roleplay/close_popup.svg">
        </a>
        <div>
            <h1>Forgot your password?</h1>
            <p>We will send you instructions on how to reset your password by email.</p>
            <form id="forgot_password_form">
                <input id="forgot_password_email" type="email" name="forgot_password_email" placeholder="Enter your email" required>
                <p class="hidden success-message"></p>
                <p class="hidden error-message"></p>
                <button id="forgot_password" onclick="resetPassword(event);" class="primary">Submit</button>
            </form>
        </div>
    </dialog>

    <dialog id="dont_remember_account_popup" class="elsa-modal remember-account display-none">
        <a href="#0" class="close_button" onclick="closeDontRememberAccountPopup(event);">
            <img src="https://d1t11jpd823i7r.cloudfront.net/roleplay/close_popup.svg">
        </a>
        <h1>Don't remember your account details?</h1>
        <div>
            <img src="https://d1t11jpd823i7r.cloudfront.net/roleplay/remember-account.png">
            <div class="account-steps">
                <div class="step-1">
                    <h2 class="has_line">STEP 1</h2>
                    <p>Open&nbsp;<b>the ELSA app</b></p>
                </div>
                <div class="step-2">
                    <h2 class="has_line">STEP 2</h2>
                    <p>Go to&nbsp;<b>Profile tab</b></p>
                </div>
                <div class="step-3">
                    <h2 class="has_line">STEP 3</h2>
                    <p>Click&nbsp;<b>Edit your Profile</b></p>
                </div>
                <div class="step-4">
                    <h2>STEP 4</h2>
                    <p>Check your account details</p>
                </div>
            </div>
        </div>
    </dialog>
    <dialog id="message_modal" class="elsa-modal display-none">
        <div>
            <h1>Oop!</h1>
            <p id="message" style="display: block!important;"></p>
            <form>
                <button type="" class="primary" onclick="closeMessagePopup(event);">OK</button>
            </form>
        </div>
    </dialog>

</div>
<script>
    function active_this_tab(className) {
        let elements = document.getElementsByClassName('register__tab-bg active');
        while(elements.length > 0){
            elements[0].classList.remove('active');
        }
        elements = document.getElementsByClassName('register__tab-item active');
        while(elements.length > 0){
            elements[0].classList.remove('active');
        }
        if(className == 'new') {
            elements = document.getElementsByClassName('new');
            for (var i = 0; i < elements.length; i++) {
               elements[i].classList.add('active');
            }
            document.getElementById('register__tab-content__corner').classList.remove('left');
            document.getElementById('register__tab-content__corner').classList.add('right');
        } else {
            elements = document.getElementsByClassName('old');
            for (var i = 0; i < elements.length; i++) {
               elements[i].classList.add('active');
            }
            document.getElementById('register__tab-content__corner').classList.remove('right');
            document.getElementById('register__tab-content__corner').classList.add('left');
        }
    }
    function active_this_form(className) {
        let elements = document.getElementsByClassName('register__tab-item__instruction active');
        while(elements.length > 0){
            elements[0].classList.remove('active');
        }
        elements = document.getElementsByClassName('register__tab-item__form active');
        while(elements.length > 0){
            elements[0].classList.remove('active');
        }
        if(className == 'email') {
            elements = document.getElementsByClassName('email');
            for (var i = 0; i < elements.length; i++) {
               elements[i].classList.add('active');
            }
        } else {
            elements = document.getElementsByClassName('social');
            for (var i = 0; i < elements.length; i++) {
               elements[i].classList.add('active');
            }
        }
    }
</script>
<script>
    var SignupValidationUI = {
        showEmailError: function() {
            document.getElementById('signup_email_validation').classList.remove('display-none');
        },
        showPasswordError: function() {
            document.getElementById('signup_password_validation').classList.remove('display-none');
        },
        showPasswordConfirmError: function() {
            document.getElementById('signup_password2_validation').classList.remove('display-none');
        },
        hideEmailError: function() {
            document.getElementById('signup_email_validation').classList.add('display-none');
        },
        hidePasswordError: function() {
            document.getElementById('signup_password_validation').classList.add('display-none');
        },
        hidePasswordConfirmError: function() {
            document.getElementById('signup_password2_validation').classList.add('display-none');
        }
    }
    function showFormError(elementId, message) {
        document.getElementById(elementId).innerText = message;
        document.getElementById(elementId).classList.remove('display-none');
    }
    function hideFormError(elementId) {
        document.getElementById(elementId).classList.add('display-none');
    }
</script>
<script>
    function showBlockPopupInstruction() {
        let errorMessage = 'Your browser blocked the login/signup popup. Please follow the <a href="https://support.apple.com/guide/safari/block-pop-ups-sfri40696/mac">instruction</a> to unblock it.'
        showMessageModal(errorMessage);
    }
    function clog(level, message) {
        try {
            $.ajax({
                type: 'POST',
                url: '/internal/logit',
                data: {'level': level, 'message': message},
            }).done(function(data) {
                console.log(data);
            }).fail(function(jqXHR, textStatus) {
                console.log(jqXHR, textStatus);
            });
        } catch (error) {
            // Do nothing
        }

    }
    function registerSuccessful(email) {
        var url = window.location.href;
        var Params = url.split('?')[1];
        var newUrl = '/en/elsa-ai-early-access-register-successfull'+(Params ? '?'+Params : '');
        window.LoginObj.doTracking('EVENT', 'af_complete_AI_registration', window.LoginObj.externalId, email, window.LoginObj._action);
        window.location.href = newUrl;
    }
    function informErrorModal(errorMessage) {
        // showMessageModal(errorMessage);
        let action = window.LoginObj._action;
        let elementId = 'email_signup_error';
        if (action == 'login') {
            elementId = 'email_login_error';
        } else if (action == 'fb_login'){
            elementId = 'fb_login_error';
        } else if (action == 'apple_login') {
            elementId = 'apple_login_error';
        } else if (action == 'fb_signup'){
            elementId = 'fb_signup_error';
        } else if (action == 'apple_signup') {
            elementId = 'apple_signup_error';
        }
        window.showFormError(elementId, errorMessage);
    }
    function informErrorEmailPopup(errorMessage) {
        window.showFormError('email_popup_error', errorMessage);
    }
    function hideErrorModal() {
        let _l = ['email_signup_error', 'email_login_error', 'fb_login_error', 'fb_signup_error', 'apple_login_error', 'apple_signup_error'];
        for (var i = _l.length - 1; i >= 0; i--) {
            window.hideFormError(_l[i]);
        }
    }
    var _retry_register = 5;
    function earlyAccessRegister(_email) {
        if (window.ROLEPLAY_EARLY_ACCESS) {
            window.LoginObj.setLoadingStatus(true);
            window.ROLEPLAY_EARLY_ACCESS.register(
                be_host,
                window.LoginObj.sessionToken,
                function(result){
                    if (result.status == 204 || result.status == 200 || result.status == 409) {
                        if (_email == LoginObj.userEmail) {
                            window.LoginObj.setLoadingStatus(false);
                            localStorage.setItem("early_access_role_play_email", LoginObj.userEmail || _email);
                            window.registerSuccessful(_email);
                            return;
                        }
                        window.ROLEPLAY_EARLY_ACCESS.update_email(
                            be_host,
                            window.LoginObj.sessionToken,
                            LoginObj.userEmail || _email,
                            function(result_2){
                                window.LoginObj.setLoadingStatus(false);
                                console.log('result', result_2);
                                if (result_2.status >= 200 && result_2.status < 400) {
                                    // LoginObj.userEmail = LoginObj.userEmail || _email;
                                    localStorage.setItem("early_access_role_play_email", LoginObj.userEmail || _email);
                                    window.registerSuccessful(LoginObj.userEmail || _email);
                                } else {
                                    // window.informErrorEmailPopup(result_2.text);
                                    let _req = '';
                                    try{
                                        _req = `${window.ROLEPLAY_EARLY_ACCESS.request_method} url: ${window.ROLEPLAY_EARLY_ACCESS.request_url} header: ${window.ROLEPLAY_EARLY_ACCESS.request_headers}`;
                                    }
                                    catch (e) {

                                    }
                                    let error_msg = `${_retry_register?'retried_register':''} EARLY-ACCESS-UPDATE-EMAIL::ERROR::${JSON.stringify(result_2)} ${window.LoginObj._action} token: ${window.LoginObj.sessionToken} ${LoginObj.userEmail || _email} ${_req}`;
                                    console.log('error', error_msg);
                                    window.clog('error', error_msg);
                                    let r,m='';
                                    try {
                                        r = JSON.parse(result_2.text)
                                        m = r.message
                                    } catch(err)  {
                                        m = result_2.text
                                    }
                                    window.informErrorEmailPopup(m);
                                }
                            },  function(error){
                                window.LoginObj.setLoadingStatus(false);
                                let _req = '';
                                try{
                                    _req = `${window.ROLEPLAY_EARLY_ACCESS.request_method} url: ${window.ROLEPLAY_EARLY_ACCESS.request_url} header: ${window.ROLEPLAY_EARLY_ACCESS.request_headers}`;
                                }
                                catch (e) {

                                }
                                let error_msg = `${_retry_register?'retried_register':''} EARLY-ACCESS-UPDATE-EMAIL::ERROR::${JSON.stringify(error)} ${window.LoginObj._action} token: ${window.LoginObj.sessionToken} ${LoginObj.userEmail || _email} ${_req}`;
                                console.log('error', error_msg);
                                window.clog('error', error_msg);
                                // window.informErrorModal(error);
                                window.informErrorEmailPopup(error);
                            });
                    // } else if (result.status == 200 || result.status == 409) {
                    // 	window.LoginObj.setLoadingStatus(false);
                    // 	window.informErrorModal('You have registered recently');
                    } else {
                        if (result.status == 401 && _retry_register > 0) {
                            setTimeout(function() {
                                _retry_register--;
                                earlyAccessRegister(_email);
                            }, 2000);
                        } else {
                            let _req = '';
                            try{
                                _req = `${window.ROLEPLAY_EARLY_ACCESS.request_method} url: ${window.ROLEPLAY_EARLY_ACCESS.request_url} header: ${window.ROLEPLAY_EARLY_ACCESS.request_headers}`;
                            }
                            catch (e) {

                            }
                            let error_msg = `${_retry_register?'retried_register':''} EARLY-ACCESS-REGISTER::ERROR::${JSON.stringify(result)} ${window.LoginObj._action} token: ${window.LoginObj.sessionToken} ${_req} `;
                            console.log('error-result', error_msg);
                            window.clog('error', error_msg);

                            window.LoginObj.setLoadingStatus(false);
                            let r,m='';
                            try {
                                r = JSON.parse(result.text)
                                m = r.message
                            } catch(err)  {
                                m = result.text
                            }
                            if (_email == LoginObj.userEmail) {
                                window.informErrorModal(m);
                            } else {

                                window.informErrorEmailPopup(m);
                            }
                        }
                        
                    }
                }, function(error){
                    window.LoginObj.setLoadingStatus(false);
                    let _req = '';
                    try{
                        _req = `${window.ROLEPLAY_EARLY_ACCESS.request_method} url: ${window.ROLEPLAY_EARLY_ACCESS.request_url} header: ${window.ROLEPLAY_EARLY_ACCESS.request_headers}`;
                    }
                    catch (e) {

                    }
                    let error_msg = `${_retry_register?'retried_register':''} EARLY-ACCESS-REGISTER::ERROR::${JSON.stringify(error)} ${window.LoginObj._action} token: ${window.LoginObj.sessionToken} ${_req}`;
                    console.log('error', error_msg);
                    window.clog('error', error_msg);
                    if (_email == LoginObj.userEmail) {
                        window.informErrorModal(error_msg);
                    } else {
                        window.informErrorEmailPopup(error_msg);
                    }
                });
        }

    }
    var didLoadingScript = false;
    function scriptLoaded() {
        // TODO: active form
        window.LoginObj.setReCaptchaSiteKey('6LdEoIQbAAAAAK_VnAw-BhV3n6EF3oatoFcPgvTW');
        window.LoginObj.setElementIdForReCaptchaRender(
            'login_button', 'signup_button',
            'fb_login_button', 'fb_signup_button',
            'apple_login_button', 'apple_signup_button'
        );
        window.LoginObj.setApiUrl('/api/login', '/api/signup');
        window.LoginObj.setSuccessCallback(function() {
            if(!LoginObj.userEmail) window.ask_for_email();
            else {
                earlyAccessRegister(LoginObj.userEmail);
            }
        });
        window.LoginObj.setShowErrorMessage(informErrorModal);
        window.LoginObj.setHideErrorMessage(hideErrorModal);
        window.LoginObj.init();
        setTimeout(function() {
            if(!didLoadingScript) {
                didLoadingScript = true;
                window.LoginObj.aSyncLoadScript();
            }
        }, 4000);
    };
    var myListener = function () {
        console.log('mousemove');
        document.removeEventListener('mousemove', myListener, false);
        // do stuff
        setTimeout(function() {
            if(!didLoadingScript) {
                didLoadingScript = true;
                window.LoginObj.aSyncLoadScript();
            }
        }, 1500);
    };

    document.addEventListener('mousemove', myListener, false);

    function bindValidation() {
        console.log('bindToSignupPassword')
        // LoginValidation.bindToSignupPassword('signup_password');
        LoginValidation.bindToSignupForm('signup_email', 'signup_password', 'signup_password2');
        LoginValidation.bindToEmailInput('email_ask', 'email_ask_validation');
    }

    function getReferralUrl() {
        var url = window.location.href;
        var urlWithoutParams = url.split('?')[0].replace('https://', '');
        var urlParams = new URLSearchParams(window.location.search);
        var utmMedium = urlParams.get('utm_medium');
        var newUrlWithParams = url.replace('utm_medium=' + utmMedium, 'utm_medium=referral');
        localStorage.setItem("newUrlWithParams", newUrlWithParams);
        localStorage.setItem("urlWithoutParams", urlWithoutParams);
        document.getElementById('referal-url').innerHTML = urlWithoutParams;
    }

    function copyReferalLink() {
        navigator.clipboard.writeText(localStorage.getItem("newUrlWithParams"));
        document.querySelector('.copy-success').classList.remove('hidden');
        setTimeout(function() {
            document.querySelector('.copy-success').classList.add('hidden');
        }, 4000);
    }
    document.addEventListener('DOMContentLoaded', getReferralUrl, false);
</script>

<script src="/wp-content/themes/elsatheme/pages/assets/js/login.js?v=65" async defer onload="scriptLoaded()">
</script>
<script src="/wp-content/themes/elsatheme/pages/assets/js/login.validation.js?v=9" defer onload="bindValidation()">
</script>
<script src="/wp-content/themes/elsatheme/pages/assets/js/early-access.js?v=16" async defer>
</script>
<script defer src="/assets/js/tool/sentry.js?t=1539184857"></script>

<dialog id="loader-cover">
    <div id="loader"></div>
</dialog>
<script>
    var myVar;

    function loadingL() {
        document.getElementById("loader-cover").style.display = "block";
        showDialog("loader-cover");
    }

    function stopLoadingL() {
        document.getElementById("loader-cover").style.display = "none";
        hideDialog("loader-cover");
    }

    function showDialog(dialogId) {
        try{
            document.getElementById(dialogId).showModal();
        } catch(err) {
            document.getElementById(dialogId).setAttribute('open', '')
        }
    }
    function hideDialog(dialogId) {
        try{
            document.getElementById(dialogId).close();
        } catch(err) {
            document.getElementById(dialogId).removeAttribute('open')
        }
    }
</script>

<script>
    function showMessageModal(message) {
        document.getElementById('message_modal').classList.remove('display-none');
        document.getElementById('dialog-cover').classList.remove('display-none');
        document.getElementById('message').innerHTML = message;
        showDialog('message_modal');
    }
    function closeMessagePopup(event) {
        event.preventDefault(); // We don't want to submit this fake form
        document.getElementById('message_modal').classList.add('display-none');
        document.getElementById('dialog-cover').classList.add('display-none');
        hideDialog('message_modal');
    }
</script>
<script>
    function register(event) {
        event.preventDefault();
        if(!window.LoginValidation.checkEmail(document.getElementById('email_ask').value)) {
            // informErrorModal('Please enter a valid email address.');
            window.informErrorEmailPopup('Please enter a valid email address.');
            return;
        }
        earlyAccessRegister(document.getElementById('email_ask').value);
    }
    function ask_for_email() {
        document.getElementById('ask_for_email_popup').classList.remove('display-none');
        document.getElementById('dialog-cover').classList.remove('display-none');
        showDialog('ask_for_email_popup');
    }
    function closePopup(event) {
        event.preventDefault(); // We don't want to submit this fake form
        document.getElementById('ask_for_email_popup').classList.add('display-none');
        document.getElementById('dialog-cover').classList.add('display-none');
        hideDialog('ask_for_email_popup');
    }

    function forgotPassword() {
        document.getElementById('dialog-cover').classList.remove('display-none');
        document.getElementById('forgot_password_popup').classList.remove('display-none');
        showDialog('forgot_password_popup');
    }
    function closeForgotPasswordPopup(event) {
        event.preventDefault();
        document.getElementById('dialog-cover').classList.add('display-none');
        document.getElementById('forgot_password_popup').classList.add('display-none');
        hideDialog('forgot_password_popup');
        document.getElementById('forgot_password_email').value = '';
        document.getElementsByClassName('success-message')[0].classList.add('hidden');
        document.getElementsByClassName('error-message')[0].classList.add('hidden');
        document.getElementById('forgot_password').innerHTML = 'Submit';
        document.getElementById('forgot_password_email').removeAttribute('disabled');
    }
    function resetPassword(event) {
        event.preventDefault();
        var email = document.getElementById('forgot_password_email');
        var button = document.getElementById('forgot_password');
        var success_msg = document.getElementsByClassName('success-message')[0];
        var error_msg = document.getElementsByClassName('error-message')[0];
          var validEmailRegex = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*$/;
        if(button.innerHTML == 'Done') {
            closeForgotPasswordPopup(event);
            return;
        }
        if(email.value == '') {
            success_msg.classList.add('hidden');
            error_msg.classList.remove('hidden');
            error_msg.innerHTML = 'Please enter your email';
        }
        else if(!email.value.match(validEmailRegex))
        {
            success_msg.classList.add('hidden');
            error_msg.classList.remove('hidden');
            error_msg.innerHTML = 'Invalid Email';
        }
          else {
            loadingL()
            button.innerHTML = 'Sending...';
            button.setAttribute('disabled', true);
            var _url = be_host+'user/api/v1/password/reset?e='+email.value;
            $.ajax({
            type: "GET",
            url: _url,
            success: function (response) {
                stopLoadingL()
                success_msg.innerHTML = response.message + ' Please check your email and the Spam folder.'
                success_msg.classList.remove('hidden');
                error_msg.classList.add('hidden');
                button.innerHTML = 'Done';
                button.removeAttribute('disabled');
                email.value = '';
                email.setAttribute('disabled', true);
            },
            error: function (response) {
                stopLoadingL()
                if(response.status == 404)
                    error_msg.innerHTML = 'Email ' + response.statusText
                else if(response.status == 400)
                    error_msg.innerHTML = 'Missing or invalid Email'
                else
                    error_msg.innerHTML = 'Server Error'
                    error_msg.classList.remove('hidden');
                    success_msg.classList.add('hidden');
                    button.innerHTML = 'Submit';
                    button.removeAttribute('disabled');
                }
            });
          }
    }

    function DontRememberAccount() {
        document.getElementById('dialog-cover').classList.remove('display-none');
        document.getElementById('dont_remember_account_popup').classList.remove('display-none');
        showDialog('dont_remember_account_popup');
    }
    function closeDontRememberAccountPopup(event) {
        event.preventDefault();
        document.getElementById('dialog-cover').classList.add('display-none');
        document.getElementById('dont_remember_account_popup').classList.add('display-none');
        hideDialog('dont_remember_account_popup');
    }
    document.addEventListener('keydown', (event) => {    
        if (event.key === 'Escape') {
            document.getElementById('dialog-cover').classList.add('display-none');
        }
    });
</script>
</template>
  
  <script>
  export default {
    methods: {
      clickCTA() {
        const width = window.innerWidth || document.documentElement.clientWidth || document.body.clientWidth
        if(width >= 1024) {
          document.documentElement.scrollTop = document.body.scrollTop = 550
        } else {
          document.documentElement.scrollTop = document.body.scrollTop = 380
        }
      }
    }
  }
  </script>
  
  <style lang="scss" scoped>
  
  </style>
  <style type="text/css">

  @font-face {
    font-family: 'SF Pro Display';
    font-weight: normal;
    font-style: normal;
    font-display: swap;
    src:  local('Arial'), local('Helvetica'), url('https://d1t11jpd823i7r.cloudfront.net/font/SFUIDisplay-Regular.ttf');
    src: url('https://d1t11jpd823i7r.cloudfront.net/font/SFUIDisplay-Regular.ttf');
  }
  
  @font-face {
    font-family: 'SF Pro Display';
    font-weight: 500;
    font-style: normal;
    font-display: swap;
    src:  local('Arial'), local('Helvetica'), url('https://d1t11jpd823i7r.cloudfront.net/font/SFUIDisplay-Medium.ttf');
    src: url('https://d1t11jpd823i7r.cloudfront.net/font/SFUIDisplay-Medium.ttf');
  }
  
  @font-face {
    font-family: 'SF Pro Display';
    font-weight: 600;
    font-style: normal;
    font-display: swap;
  
    src: local('Arial'), local('Helvetica'), url('https://d1t11jpd823i7r.cloudfront.net/font/SFUIDisplay-Semibold.ttf');
    src: url('https://d1t11jpd823i7r.cloudfront.net/font/SFUIDisplay-Semibold.ttf');
  }
  
  @font-face {
    font-family: 'Adjust Local';
    font-weight: 600;
    font-style: normal;
    font-display: swap;
    size-adjust: 96%;
    src: local('Arial'), local('Helvetica');
  }
  
  @font-face {
    font-family: 'SF Pro Display';
    font-weight: 700;
    font-style: normal;
    font-display: swap;
    src:  local('Arial'), local('Helvetica'), url('https://d1t11jpd823i7r.cloudfront.net/font/SFUIDisplay-Bold.ttf');
    src: url('https://d1t11jpd823i7r.cloudfront.net/font/SFUIDisplay-Bold.ttf');
  }
  
  @font-face {
    font-family: 'SF Pro Display';
    font-weight: 800;
    font-style: normal;
    font-display: swap;
    src: local('Arial'), local('Helvetica'), url('https://d1t11jpd823i7r.cloudfront.net/font/SFUIDisplay-Heavy.ttf');
    src: url('https://d1t11jpd823i7r.cloudfront.net/font/SFUIDisplay-Heavy.ttf');
  }
  html {
      font-family: 'SF Pro Display', sans-serif;
  }
  </style>
  
    <style>
        :root {
        --blue-bg: #59A0FF;
        --title-gradient: linear-gradient(135.04deg, #22F8E9 -5.99%, #7F2AFF 117.17%);
        --button-gradient:  linear-gradient(180deg, #35C9F9 0%, #6C52FE 100%);
        --button-hover-gradient: linear-gradient(1deg, #6EE8FF 0%, #3A87FF 100%);
        --button-gradient-old:  linear-gradient(180.04deg, #6EE8FF 0.45%, #3A87FF 101.21%);
        --button-hover-gradient-old: linear-gradient(1deg,#29f4ff -46.11%,#5257ff 151.97%);
        --highlight-text-color: #22F8E9;
      }
  
    </style>
  <style type="text/css" name="layout">
      html {
          /*font-size: 10px;*/
          font-size: 0.7142857143vw;
      }
      h1 {
          display:  block;
      }
      .text_center {
          text-align: center;
      }
      * {
          margin: 0;
          box-sizing: border-box;
          font-family: 'SF Pro Display', sans-serif;
      }
      body {
          display: flex;
          justify-content: center;
          background-color:rgba(0,0,0,0.4);
          color: #fff;
          font-size: 1.6rem;
      }
      .container {
          /*width: 1400px;*/
          max-width: 100vw;
          background-color: #221E4F;
          display: grid;
          grid-template-areas:
              'r1 r1 r1 r1 r1 r1'
              'r2 r2 r2 r2 r2 r2'
              'r3c1 r3c1 r3c1 r3c2 r3c2 r3c2'
              'mouse mouse mouse mouse mouse mouse'
              'r4 r4 r4 r4 r4 r4'
              'r5c1 r5c1 r5c2 r5c2 r5c3 r5c3'
              'r6c1 r6c1 r6c1 r6c2 r6c2 r6c2'
              'mt mt mt mt mt mt'
              'dt dt dt dt dt dt'
              'r7 r7 r7 r7 r7 r7'
              'r8 r8 r8 r8 r8 r8'
              /*'r8c1 r8c1 r8c1 r8c2 r8c2 r8c2'*/
              'r9 r9 r9 r9 r9 r9';
          grid-auto-columns: 1fr;
          padding: 4.7rem 14.4rem;
          column-gap: 0rem;
          background-image: url(https://d1t11jpd823i7r.cloudfront.net/roleplay/roleplay_bg_2.svg);
          background-size: cover;
          background-repeat: no-repeat;
      }
      .grid_item {
          display:  flex;
          flex-direction: column;
      }
      .grid_item > * {
          margin:  auto;
      }
      .title {
          /*grid-area: r1;*/
          /* Register to waitlist */
          font-family: 'SF Pro Display', 'Adjust Local', sans-serif;
          font-style: normal;
          font-weight: 600;
          font-size: 2.8rem;
          line-height: 4.0rem;
          letter-spacing: 0.2rem;
          text-transform: uppercase;
  
          background: linear-gradient(135.04deg, #22F8E9 -5.99%, #7F2AFF 117.17%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          text-fill-color: transparent;
          margin:  0;
          z-index: 1;
      }
      /*.title span {
          font-weight: 400;
      }*/
      .description {
          /*grid-area: r2;*/
          margin-top: 0.8rem;
          margin-bottom: 2.4rem;
          color: #FFF;
          text-align: center;
          font-size: 1.9rem;
          font-weight: 500;
          line-height: 3.2rem;
          letter-spacing: 0.1rem;
          width:  54.8rem;
          max-width: 100%;
          z-index: 1;
      }
      .description .color1 {
          color: #25D366;
          font-weight: 600;
      }
      .description .color2 {
          color: #33B6FF;
          font-weight: 600;
      }
      .symbol {
          grid-area: r3c1;
  
      }
      .symbol_image {
          margin-top: 2.9rem;
          width: 100%;
          position: relative;
          display: flex;
          flex-direction: column;
          align-items:center;
      }
      .symbol img.first-child {
          margin: auto;
          /*width: 35.5rem;*/
          height: auto;
          width: 52.8rem;
          margin-left: -0.4rem;
          position: absolute;
          top:  5rem;
      }
      .symbol img.last-child {
          margin: auto;
          /*width: 35.5rem;*/
          height: auto;
          width: 40.8rem;
          z-index: 1;
          margin-top: -9rem;
      }
      .modol {
          margin-top:  2.4rem;
      }
      .modol span {
          color: #FFF;
          text-align: center;
          font-size: 2.8rem;
          font-style: normal;
          font-weight: 600;
          line-height: 3.2rem;
          letter-spacing: 0.4rem;
      }
      .modol button {
          width:  54.8rem;
          max-width: 100%;
          height: 12.2rem;
          border-radius: 4rem;
          background: linear-gradient(150deg, rgba(34, 248, 233, 0.14) 0%, rgba(127, 42, 255, 0.14) 100%);
          filter: blur(32px);
          position: absolute;
          bottom:  -2rem;
      }
      .last-child-shadow {
          width: 35rem;
          height: 35rem;
          top: -5rem;
          border-radius: 23.1872rem;
          background: linear-gradient(135deg, #22F8E9 14.78%, #7F2AFF 85.41%);
          filter: blur(146.19808959960938px);
          position: absolute;
      }
      .symbol img.bg-child {
          margin: auto;
          position: absolute;
          width: 75rem;
          /* max-width: 100%; */
          top: 13rem;
          height: auto;
          z-index: 0;
          left: 12rem;
      }
      .register {
          grid-area: r3c2;
      }
      .register > div {
          margin: auto;
          width: 48.0rem;
          /*height:52.1rem;*/
          border-radius: 3.2rem;
          /*background: #27AE60;*/
      }
      .mouse {
          grid-area: mouse;
      }
      .mouse,.mouse-up {
          cursor: pointer;
          margin:  auto;
          margin-top: 5.0rem;
          padding: 1.2rem;
          display: flex;
          flex-direction: column;
          align-items: center;
          border-radius: 1.6rem;
          background: rgba(255, 255, 255, 0.10);
          z-index: 1;
      }
      .mouse-up {
          grid-area: mt;
      }
      .mouse_text {
          /*grid-area: mt;*/
          margin-top: 0.8rem;
          font-size: 1.8rem;
          line-height: 2.4rem;
          letter-spacing: -0.025rem;
      }
      .explaination {
          grid-area: r4;
          margin-top: 4.0rem;
          margin-bottom: 4.0rem;
      }
      .step {
          row-gap: 1.6rem;
      }
      .step > * {
          margin: auto;
             text-align: center;
             margin-top: 0;
             margin-bottom: 0;
      }
      .step > img:first-child {
          width: 5.6rem;
          height: auto;
      }
      .step > h2 {
          color: var(--highlight-text-color);
          font-size: 2rem;
          line-height: 3.2rem;
          letter-spacing: .2rem;
      }
      .step > p {
          margin-top: 1.2rem;
          font-size: 1.8rem;
          line-height: 2.4rem;
      }
      .step .has_line::after {
          content: '';
          position: absolute;
          width: 25.2rem;
          height: 0.1rem;
          background: #fff;
          margin-top: 1.6rem;
          margin-left: -35.5rem;
          background-color: #25d366;
      }
      .step_1 {
          grid-area: r5c1;
      }
  
      .step_1 > * {
          width: 32.0rem;
      }
      .step_2 {
          grid-area: r5c2;
  
      }
      .step_2 * {
          width: 36.0rem;
  
      }
      .step_3 {
          grid-area: r5c3;
      }
      .step_3 * {
          width: fit-content;
          height: auto;
      }
      .step_3 div {
          font-size: 1.6rem;
          line-height: 2.4rem;
          display: flex;
          justify-content: space-between;
          height: 4.8rem;
          align-items: center;
          background-color: white;
          border-radius: 1.6rem;
          color: black;
          padding: 0 1.6rem;
          font-weight: 600;
          gap: 0.8rem;
          width: max-content;
      }
      .step_3 div p,
      .copy-success p {
          margin: 0;
      }
      .step_3 div a {
          color: #2F80ED;
          cursor: pointer;
      }
      .step_3 div a:hover {
          color: #00ffa7;
      }
      .copy-success {
          width: 20.2rem !important;
          height: 4.8rem !important;
          border-radius: 0.8rem !important;
          background-color: #FFFFFF1A !important;
          display: flex !important;
          justify-content: center !important;
          align-items: center !important;
          gap: 1.2rem !important;
          font-size: 1.6rem !important;
          line-height: 2.4rem !important;
          color: #fff !important;
          padding: 0 !important;
          font-weight: unset !important;
          margin: auto;
      }
      .copy-success img {
          width: 2.4rem;
          height: 2.4rem;
      }
      .introducing {
          grid-area: r6c1;
          align-items: flex-start;
          margin-top: 7.2rem;
      }
      .introducing > * {
          margin-left: 0;
      }
      .introducing > h2 {
          width: 57.3rem;
          margin-left: 0;
          font-style: normal;
          font-weight: 500;
          font-size: 3.2rem;
          line-height: 4.0rem;
          margin-bottom: 1.6rem;
      }
      .introducing > h2 > span{
          font-style: normal;
          font-weight: 700;
          font-size: 3.2rem;
          line-height: 4.8rem;
  
          color: var(--highlight-text-color);
      }
      .introducing > img.visual {
          width: 45.4rem;
          height: auto;
          margin-top: 2.4rem;
          margin-bottom: 2.4rem;
      }
      .introducing > p {
          /*width: 54.9rem;*/
          max-width: 100%;
          margin-top: 0;
          margin-bottom: 0;
      }
      .introducing > p.first-child {
          font-size: 2.4rem;
          line-height: 3.2rem;
          font-weight: 400;
          letter-spacing: 0.05rem;
      }
      .introducing > p.first-child > span {
          color: #25D366;
          font-weight: 600;
      }
      .introducing > p.second-child {
          font-size: 2.0rem;
          line-height: 2.8rem;
          /*margin-bottom: 1.6rem;*/
      }
      .introducing > img.feature-image {
          /*width: 43rem;*/
          max-width: 100%;
          height: 21.6rem;
          width: auto;
          margin-top:1.6rem;
          margin-bottom: 0.8rem;
      }
      .chat_sample {
          grid-area: r6c2;
          margin-top: 9.6rem;
          flex-direction: row;
          flex-wrap: wrap;
          column-gap:  1.2rem;
      }
      .intro-image {
          width: 52.9rem;
          max-width: 100%;
          height: auto;
      }
      .download__text {
          grid-area: dt;
  
          display: flex;
          color: #FFF;
          text-align: center;
          justify-content: center;
          align-items: center;
  
          color: #FFF;
          text-align: center;
          font-size: 2.4rem;
          font-weight: 500;
          line-height: 3.2rem;
          margin-top: 1.6rem;
      }
      .qrcode-grid {
          grid-area: r7;
          margin-top: 2.4rem;
          margin-bottom: 4.0rem;
          color: var(--highlight-text-color);
          font-size: 1.6rem;
          line-height: 2.4rem;
          font-weight: 600;
      }
      .QRcode {
          width: 14.4rem;
          height: 14.4rem;
          margin: 0.8rem auto 1.6rem auto!important;
          border: 0.4rem solid var(--highlight-text-color);
          border-radius: 0.4rem;
          align-items: center;
          justify-content: center;
          display: flex;
      }
      #QRcode canvas {
          width: 100%;
          height: 100%;
          background: white;
          padding: 0.8rem;
      }
      #QRcode #qr-loader {
          position: absolute;
          z-index: 2;
          margin: 0;
          border: 5px solid #f3f3f3;
          border-radius: 50%;
          border-top: 5px solid #27ae60;
          width: 6rem;
          height: 6rem;
          -webkit-animation: spin 2s linear infinite;
          animation: spin 2s linear infinite;
      }
      #QRcode img {
          width: 100%;
          height: 100%;
          z-index: 1;
          opacity: 0.5;
      }
      .download__android {
          grid-area: r8;
          text-align: center;
          margin: auto;
      }
      .download__apple {
          grid-area: r8;
          /*text-align: right;*/
          text-align: center;
          margin: auto;
      }
      .copyright {
          grid-area: r9;
          margin-top: 4.0rem;
          opacity: 0.7;
      }
      .copyright a{
          color: white;
          text-decoration: none;
      }
      @media (max-width: 1400px) {
          html {
              font-size: 0.7142857143vw;
          }
      }
      .hidden {
          display: none!important;
      }
      .download__text__mobile {
          display: none;
      }
      .mobile_only {
          display: none;
      }
      .desktop_only {
          display: block;
      }
      .logo {
          /*grid-area: r0;*/
          width: 100%;
          margin-bottom:  4rem;
      }
      .logo img {
          width: 14.86rem;
      }
  </style>
  <style name="mobile">
      @media (max-width: 768px) {
          .logo {
              text-align: center;
              margin-bottom: 1.6rem;
          }
          .logo img {
              margin: auto;
          }
          .mobile_only {
              display: block;
          }
          .desktop_only {
              display: none;
          }
          .title {
              text-align: center;
              font-size: 2rem;
              font-style: normal;
              font-weight: 600;
              line-height: 3.2rem;
              letter-spacing: 0.1rem;
          }
  
          .description {
              color: #FFF;
              text-align: center;
              font-size: 1.6rem;
              font-style: normal;
              font-weight: 500;
              line-height: 2.4rem;
              letter-spacing: 0.1rem;
          }
          .download__text {
              grid-area: dt;
  
              display: flex;
              color: #FFF;
              text-align: center;
              justify-content: center;
              align-items: center;
              font-size: 1.6rem;
              font-weight: 500;
              line-height: 2.4rem;
          }
          .qrcode-grid {
              display: none;
          }
          html {
              font-size: 2.415458937vw;
          }
          .container {
              grid-template-areas:
                  'r1 r1'
                  'r2 r2'
                  'r3c1 r3c1'
                  'r3c2 r3c2'
                  'mouse mouse'
                  'r4 r4'
                  'r5c1 r5c1'
                  'r5c2 r5c2'
                  'r5c3 r5c3'
                  'r6c1 r6c1'
                  'r6c2 r6c2'
                  'mt mt'
                  'dt dt'
                  'r7 r7'
                  'r8 r8'
                  'r9 r9';
              background-image: url(https://d1t11jpd823i7r.cloudfront.net/roleplay/roleplay_bg_m_2.svg);
              padding: 4.0rem 1.6rem;
              column-gap: 2.0rem;
          }
          /*.step .has_line::after {
              width: 2.73rem;
              height: 1px;
              margin-top: -3rem;
              margin-left: -4rem;
              transform: rotate(90deg);
          }*/
          .step .has_line::after {
              width: 2.4rem;
              height: 2px;
              margin-top: -10.5rem;
              margin-left: -5rem;
              background-color: #25d366;
              opacity: .4;
              transform: rotate(90deg);
          }
          .symbol_image {
              margin-top: 0.83rem;
          }
          .symbol img.first-child {
              margin-left: auto;
              max-width: 100%;
              top:  0;
              width: 22rem;
          }
          .symbol img.last-child {
              height: auto;
              width: 16rem;
              margin-top: -5rem;
              margin-left: auto;
  
          }
          .symbol img.bg-child {
              top: 20rem;
              max-width: 100%;
              left:  0;
          }
          .modol {
              margin-top:  1.4rem;
          }
          .modol span {
              color: #FFF;
              text-align: center;
              font-size: 1.6rem;
              font-style: normal;
              font-weight: 600;
              line-height: 2.4rem;
              letter-spacing: 0.1rem;
          }
          .modol button {
              width:  27.1rem;
              max-width: 100%;
              height: 12.2rem;
              border-radius: 4rem;
              background: linear-gradient(150deg, rgba(34, 248, 233, 0.14) 0%, rgba(127, 42, 255, 0.14) 100%);
              filter: blur(32px);
              position: absolute;
              bottom:  -2rem;
          }
          .last-child-shadow {
              width: 15rem;
              height: 15rem;
              top: -5rem;
              border-radius: 23.1872rem;
              background: linear-gradient(135deg, #22F8E9 14.78%, #7F2AFF 85.41%);
              filter: blur(146.19808959960938px);
              position: absolute;
          }
  
          .register > div {
              margin-top: 4.0rem;
              width: 38.2rem;
              /*height:54.5rem;*/
          }
          .mouse {
              margin-top: 4.0rem;
          }
          .mouse_text {
              margin-top: 0.8rem;
          }
          .explaination {
              margin-top: 4.0rem;
              margin-bottom: 2.4rem;
          }
          .step > p {
              margin-top: 0;
              margin-bottom: 5.6rem;
              font-size: 1.8rem;
              line-height: 2.4rem;
          }
  
          .step_1 > * {
              width: 32.0rem;
          }
          .step_2 * {
              width: 36.0rem;
  
          }
          .step_3 p {
              margin-bottom: 0;
          }
          .step_3 div {
              font-size: 1.6rem;
              line-height: 1.6rem;
              width: 36.6rem;
              height: 4.8rem;
              padding: 0 1.6rem;
          }
          .introducing {
              grid-area: r6c2;
              margin-top: 3.9rem;
          }
          .intro-image {
              width: 100%;
          }
          .introducing > h2 {
              width: 36.6rem;
              margin-left: 0;
              font-style: normal;
              font-weight: 500;
              font-size: 2.4rem;
              line-height: 3.2rem;
              font-size: 2.4rem;
              margin-bottom: 1.2rem;
          }
          .introducing > h2 > span{
              font-style: normal;
              font-weight: 700;
              font-size: 2.4rem;
              line-height: 3.6rem;
          }
          .introducing > img.visual {
              width: 100%;
              height: auto;
              margin-top: 1.6rem;
              margin-bottom: 1.6rem;
          }
          .introducing > p.first-child {
              /*width: 36.6rem;*/
              font-size: 1.8rem;
              font-weight: 600;
              line-height: 2.4rem;
              font-weight: 400;
              letter-spacing: 0.05rem;
              margin-right: 0;
          }
          .introducing > p.second-child{
              font-size: 1.6rem;
              line-height: 2.4rem;
          }
          .chat_sample {
              grid-area: r6c1;
              margin-top: 8.6rem;
              column-gap:  1.2rem;
              row-gap: 1.6rem;
          }
          .introducing > img.feature-image {
              width: 100%;
              height: auto;
          }
          .chat_sample {
              margin-top: 8.0rem;
          }
  
          .download__text {
              margin-top: 7.0rem;
              margin-bottom: 1.6rem;
          }
          .download__text__mobile {
              display: flex;
              color: #FFF;
              text-align: center;
              justify-content: center;
              align-items: center;
              font-size: 1.6rem;
              font-weight: 500;
              line-height: 2.4rem;
          }
          .download__android > img {
              width: 16.5rem;
          }
          .download__apple  > img {
              width: 16.5rem;
          }
          .copyright {
              margin-top: 4.0rem;
          }
      }
  </style>
  <style name="register form">
      p.submit-error {
          display: flex;
          /*width: 20rem;*/
          padding: 1.2rem 1.6rem;
          justify-content: center;
          align-items: center;
          gap: 0.8rem;
          border-radius: 8px;
          background: #FAE2E3;
          color: #EF3352!important;
          text-align: center;
          font-size: 1.4rem;
          font-weight: 500;
          line-height: 1.6rem;
          align-self: center;
          margin-top: 1rem;
      }
      .register > div > div {
          display: flex;
  
      }
      .register__tab-nav {
          border-top-left-radius: 3.2rem;
          border-top-right-radius: 3.2rem;
          position: relative;
      }
      .register__tab-nav__bg{
          height: 100%;
          position: absolute;
          width: 100%;
          z-index: 0;
          background: var(--blue-bg);
          border-top-left-radius: 3.2rem;
          border-top-right-radius: 3.2rem;
          display: flex;
          flex-direction: column;
          align-items: center;
      }
      .register__tab-nav__bg .register__tab-nav__bg1 {
          background: var(--blue-bg);
          height: 50%;
          border-top-left-radius: 3.2rem;
          border-top-right-radius: 3.2rem;
      }
      .register__tab-nav__bg .register__tab-nav__bg2 {
          background: #fff;
          height: 50%;
          width: 70%;
      }
      .register > div .register__tab-bg {
          /*background-color: #fff;*/
          border-top-left-radius: 3.2rem;
          border-top-right-radius: 3.2rem;
          width: 58%;
          border: none;
          padding: 0;
          cursor: pointer;
          z-index: 1;
      }
      .register > div .register__tab-bg.new {
          width: 42%;
      }
      .register > div .register__tab-bg.active {
          background-color: transparent;
          cursor: auto;
      }
      .register > div .register__tab-bg > div {
          background: var(--blue-bg);
          width: 100%;
          height:5.6rem;
          border-top-left-radius: 0;
          border-top-right-radius: 3.2rem;
          border-bottom-left-radius: 3.2rem;
          border-bottom-right-radius: 0;
          border: none;
          padding: 0;
  
          font-weight: 600;
          font-size: 1.6rem;
          line-height: 1.6rem;
          /* identical to box height, or 100% */
          display: flex;
          align-items: center;
          text-align: center;
          justify-content: center;
          color: #F3F1FF;
      }
      .register > div .register__tab-bg.new > div {
          border-bottom-left-radius: 0;
          border-bottom-right-radius: 3.2rem;
          border-top-left-radius: 3.2rem;
          border-top-right-radius: 0;
      }
      .register > div .register__tab-bg.active > div {
          background-color: #fff;
          border-top-left-radius: 3.2rem;
          border-top-right-radius: 3.2rem;
          border-bottom-left-radius: 0;
          border-bottom-right-radius: 0;
  
          color: #59A0FF;
      }
      .register__tab-content {
          font-weight: 600;
          font-size: 1.4rem;
          line-height: 1.8rem;
          color: #8181A5;
          /*background: #27ae60;*/
          margin-top:  -1px;
          position: relative;
  
      }
      .register__tab-content > div.corner {
          position: absolute;
          width: 3.2rem;
          height: 3.2rem;
          background: var(--blue-bg);
          display: block;
          border-radius: 0!important;
          z-index: 0!important;
      }
      .register__tab-content > div.left {
          left: 0;
      }
      .register__tab-content > div.right {
          right: 0;
      }
      .register__tab-content > div {
          width:  100%;
          background-color: #fff;
          border-bottom-left-radius: 3.2rem;
          border-bottom-right-radius: 3.2rem;
          border-top-left-radius: 3.2rem;
          display: none;
          z-index: 1;
      }
      .register__tab-content .register__tab-item__form {
          width:  100%;
          display: none;
      }
      .register__tab-content > div.new {
          border-top-right-radius: 3.2rem;
          border-top-left-radius: 0rem;
      }
      .register__tab-content > div.active {
          display: flex;
          flex-direction: column;
          padding: 1.6rem 4.0rem 2.4rem;
      }
      .register__tab-content .register__tab-item__form.active {
          display: flex;
          flex-direction: column;
      }
      .register__tab-item input {
          border: none;
          border-bottom: solid 1px #ECECF2;
          height: 3.4rem;
          font-size: 1.4rem;
          font-weight: 600;
          line-height: 2.4rem;
      }
      .register__tab-item label {
          margin-top: 1.6rem;
      }
      .register__tab-item .register__tab-item__title {
          display: flex;
          justify-content:space-between;
      }
      .register__tab-item .register__tab-item__title h2{
          font-weight: 700;
          font-size: 2.0rem;
          line-height: 3.2rem;
          color: #121131;
      }
      .register__tab-item .register__tab-item__title img{
          width: 9.4rem;
          height: auto;
      }
      .cta-button, .register__tab-item__form button {
          padding: 1.0rem 1.6rem;
  
          /*width: 40.0rem;*/
          height: 5.4rem;
  
          /* Gradient/blue */
          background: var(--button-gradient);
          border-radius: 0.8rem;
          border:  none;
          margin-top:  2.4rem;
  
          font-weight: 500;
          font-size: 2.0rem;
          line-height: 2.0rem;
          /* identical to box height, or 100% */
          text-align: center;
          letter-spacing: 0.02rem;
  
          /* Primary/white */
          color: #FFFFFF;
      }
      .register__tab-item__instruction {
          margin-top:  1.6rem;
          display: flex;
          justify-content: center;
          align-items: center;
          column-gap: .6rem;
          font-weight: 600;
          cursor: pointer;
      }
      .register__tab-item__instruction .line {
          width: 8.6rem;
          height: 0;
          border: solid 0.5px #E6E6E6;;
      }
      .register__tab-item__instruction > span > b {
          color:  #3CADFF;
          font-weight: 600;
      }
      .register__tab-item__instruction .icon {
          width: 1.6rem;
          height: 1.6rem;
          background-image:  url('data:image/svg+xml,<svg width="17" height="16" viewBox="0 0 17 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M4.5 6L8.5 10L12.5 6" stroke="%2362617C" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>');
          background-size: cover;
          background-repeat: no-repeat;
          cursor: pointer;
      }
      .register__tab-item__instruction.active .icon {
          background-image:  url('data:image/svg+xml,<svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12 10L8 6L4 10" stroke="%2362617C" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>');
          cursor: auto;
      }
      .register__tab-item .notice {
          margin-top:  1.6rem;
          font-weight: 400;
          font-size: 1.4rem;
          line-height: 1.6rem;
          /* identical to box height, or 150% */
          text-align: center;
  
          /* Primary/gray_1 */
          color: #575579;
          margin-left: -0.4rem;
          margin-right: -0.4rem;
      }
      .register__tab-item .notice a {
          color: #478DFF;
          text-decoration: none;
      }
      .register__tab-item p {
          text-align: center;
      }
      .register__tab-item__form svg {
          margin-top: 2.4rem;
      }
      .register__tab-item__form .form-notice {
          margin-top: 0.8rem;
          font-weight: 400;
          font-size: 1.6rem;
          line-height: 2.4rem;
          /* or 150% */
          text-align: center;
          letter-spacing: -0.022rem;
  
          /* Light/Neutral -> Typography, Content, Icons/Secpndary */
          color: #62617C;
  
      }
      .register__tab-item__form button img {
          width: 2.4rem;
          height: auto;
      }
      button.facebook_button {
          width: 34.5rem;
          height: 5.4rem;
  
          background: #1877F2;
          border-radius: 1.0rem;
          display:  flex;
          justify-content: center;
          align-items: center;
          column-gap: 1.5rem;
      }
      button.apple_button {
          width: 34.5rem;
          height: 5.4rem;
  
          background: #000000;
          box-shadow: 0px 0px 3px rgba(0, 0, 0, 0.084), 0px 2px 3px rgba(0, 0, 0, 0.168);
          border-radius: 1.0rem;
          display:  flex;
          justify-content: center;
          align-items: center;
          column-gap: 1.5rem;
          margin-bottom: 2.7rem;
      }
      .social {
          align-items: center;
      }
      .register__tab-item__form.email p {
          font-weight: 500;
          font-size: 1.4rem;
          line-height: 2.4rem;
          /* identical to box height, or 171% */
          text-align: center;
  
          /* Primary/blue */
          color: #478DFF;
          margin-top: 1.2rem;
          cursor: pointer;
      }
      input:focus{
          outline: none;
      }
      button {
          cursor: pointer;
      }
      .cta-button:hover, .form-button:hover {
          background: var(--button-hover-gradient);
          color: #fff;
          text-decoration: none
      }
      .facebook_button:hover {
          background: var(--button-hover-gradient);
          color: #fff;
          text-decoration: none
      }
      .apple_button:hover {
          background: var(--button-hover-gradient);
          color: #fff;
          text-decoration: none
      }
      @media (max-width: 768px) {
          .register__tab-item__instruction {
              color: #62617C;
              font-size: 1.4rem;
              font-weight: 600;
              line-height: 1.6;
          }
          .register__tab-item__instruction .line {
              width: 7.6rem;
          }
          .register__tab-content > div.active {
              padding: 1.6rem 2.0rem;
          }
      }
  </style>
  <style name="loader">
      /* Center the loader */
      #loader {
          position: absolute;
          left: 50%;
          top: 50%;
          z-index: 1;
          width: 150px;
          height: 150px;
          margin: -75px 0 0 -75px;
          border: 16px solid #f3f3f3;
          border-radius: 50%;
          border-top: 16px solid #3498db;
          width: 120px;
          height: 120px;
          -webkit-animation: spin 2s linear infinite;
          animation: spin 2s linear infinite;
      }
  
      @-webkit-keyframes spin {
          0% {
              -webkit-transform: rotate(0deg);
          }
          100% {
              -webkit-transform: rotate(360deg);
          }
      }
  
      @keyframes spin {
          0% {
              transform: rotate(0deg);
          }
          100% {
              transform: rotate(360deg);
          }
      }
  
      /* Add animation to "page content" */
      .animate-bottom {
          position: relative;
          -webkit-animation-name: animatebottom;
          -webkit-animation-duration: 1s;
          animation-name: animatebottom;
          animation-duration: 1s
      }
  
      @-webkit-keyframes animatebottom {
          from {
              bottom: -100px;
              opacity: 0
          }
          to {
              bottom: 0px;
              opacity: 1
          }
      }
  
      @keyframes animatebottom {
          from {
              bottom: -100px;
              opacity: 0
          }
          to {
              bottom: 0;
              opacity: 1
          }
      }
  
      #loader-cover {
          display: none;
          text-align: center;
          width: 100vw;
          height: 100vh;
          max-height: 100vh;
          max-width: 100vw;
          position: fixed;
          top: 0;
          left: 0;
          background-color: rgba(50, 115, 220, 0.3);;
          z-index: 10000;
      }
  
  
      .loadersmall {
          border: 5px solid #f3f3f3;
          -webkit-animation: spin 1s linear infinite;
          animation: spin 1s linear infinite;
          border-top: 5px solid #555;
          border-radius: 50%;
          width: 50px;
          height: 50px;
          margin: auto;
      }
  
      dialog[open] {
          display: block;
      }
      dialog::backdrop {
          background: rgba(10, 9, 20, 0.50);
          box-shadow: 0px 4px 4px 0px rgba(0, 0, 0, 0.25);
      }
      #dialog-cover {
          position: fixed;
          top: 0;
          left: 0;
          width: 100vw;
          z-index: 200;
          height: 100vh;
          background: rgba(10, 9, 20, 0.50);
          box-shadow: 0px 4px 4px 0px rgba(0, 0, 0, 0.25);
          display: flex;
          align-items: center;
          justify-content: center;
      }
      @supports not selector(::backdrop) {
          #dialog-cover {
              content: '';
              position: fixed;
              top: 0;
              left: 0;
              width: 100vw;
              z-index: 200;
              height: 100vh;
              background: rgba(10, 9, 20, 0.50);
              box-shadow: 0px 4px 4px 0px rgba(0, 0, 0, 0.25);
          }
      }
      .display-none {
          display: none!important;
      }
  </style>
  <style name="modal">
      .elsa-modal {
          position: fixed;
          /*top: calc(50vh - 30rem);*/
          margin: auto;
          z-index: 1050;
          width: 59.7rem;
          /*max-width: 100%;*/
          max-height: 100vh;
          /*overflow: hidden;*/
          outline: 0;
          border-radius: 24px;
          background: #FFF;
          border: none;
          /*margin-left: 1rem;
          margin-right: 1rem;*/
      }
      .forgot-password {
          width: 67.4rem;
          max-width: 100%;
          padding: 1.6rem
      }
      .forgot-password p {
          width: auto !important;
          white-space: nowrap;
          max-width: unset !important;
      }
      .forgot-password form .success-message {
          width: auto;
          white-space: unset;
          text-align: center;
          font-size: 1.6rem;
          font-weight: 500;
          line-height: 2.4rem;
          color: #3AA578;
          background-color: #E3F5EB;
          padding: 0.8rem 1.6rem;
          border-radius: 0.8rem;
      }
      .forgot-password form .error-message {
          width: auto;
          white-space: unset;
          text-align: center;
          font-size: 1.6rem;
          font-weight: 500;
          line-height: 2.4rem;
          color: #EF3352;
          background-color: #FAE2E3;
          padding: 0.8rem 4.8rem;
          border-radius: 0.8rem;
      }
      .forgot-password > div {
          padding: 0 2.4rem 4rem !important;
      }
      .forgot-password .hidden {
          display: none !important;
      }
      .remember-account {
          width: 73.6rem;
          max-width: 100%;
          padding: 1.6rem;
          background-color: white;
          background-repeat: no-repeat;
          background-size: contain;
          background-image: url(https://d1t11jpd823i7r.cloudfront.net/roleplay/remember-account-bg.svg);
      }
      .remember-account h1 {
          margin-top: 2rem;
      }
      .remember-account > div {
          padding: 4rem 0rem 4rem !important;
          flex-direction: row !important;
          justify-content: space-evenly;
          display: flex !important;
          gap: 0 !important;
          width: auto !important;
      }
      .remember-account img {
          width: 22rem
      }
      .remember-account .account-steps {
          display: flex;
          flex-direction: column;
          text-align: center;
          gap: 5.6rem;
          width: max-content;
      }
      .remember-account .account-steps h2 {
          color: #25D366;
          font-size: 2rem;
          font-weight: 800;
          line-height: 3.2rem;
          letter-spacing: 0.2rem;
      }
      .remember-account .account-steps .has_line::after {
          width: 2.4rem;
          height: 2px;
          margin-top: 8.5rem;
          margin-left: -5.3rem;
          transform: rotate(90deg);
          content: '';
          position: absolute;
          background: #25D366;
      }
      .remember-account .account-steps p {
          color: #131031;
          font-size: 1.8rem;
          font-weight: 500;
          line-height: 2.4rem;
          letter-spacing: -0.025rem;
          width: max-content;
          margin: auto;
          flex-direction: row;
      }
      .close_button {
          display: flex;
          justify-content: flex-end;
          margin: 0.8rem 0.8rem 0 0;
          outline: none;
          float: right;
      }
      .close_button img {
          outline: none;
          width:3.2rem !important;
          height:3.2rem !important;
      }
      .elsa-modal > div {
          width: 100%;
          height: auto;
          display: inline-flex;
          flex-direction: column;
          align-items: center;
          gap: 2.4rem;
          padding: 4rem;
      }
      .elsa-modal h1 {
          color: #131031;
          text-align: center;
          font-size: 2.8rem;
          font-family: SF Pro Display;
          font-weight: 700;
          line-height: 3.2rem;
      }
      .elsa-modal p {
          display: flex;
          width: 51.7rem;
          max-width: 100%;
          flex-direction: column;
          text-align: center;
          font-size: 2rem;
          font-family: SF Pro Display;
          font-weight: 500;
          line-height: 3.2rem;
          color: #62617C;
      }
      .elsa-modal form {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 1.6rem;
          width: 44rem;
          max-width: 100%;
      }
      .elsa-modal form input {
          display: flex;
          width: 44rem;
          max-width: 100%;
          padding: 1.2rem 2.4rem;
          justify-content: center;
          align-items: center;
          gap: 0.8rem;
          border-radius: 0.8rem;
          border: 2px solid #D7D6D6;
          background: #FFF;
  
          color: #000;
          text-align: center;
          /* Speech Analyzer -> SF Pro/Title 6 -> Med */
          font-size: 2rem;
          font-family: SF Pro Display;
          font-weight: 500;
          line-height: 3.2rem;
          letter-spacing: -0.05rem;
      }
      .elsa-modal form button.primary {
          width: 44rem;
          max-width: 100%;
          height: 4.8rem;
          background: linear-gradient(180.04deg, #29F4FF 0.45%, #5257FF 101.21%);
          border: none;
          border-radius: 0.8rem;
          color: #FFF;
          text-align: center;
          /* Speech Analyzer -> SF Pro/Title 6 -> Med */
          font-size: 2rem;
          font-family: SF Pro Display;
          font-weight: 500;
          line-height: 3.2rem;
          letter-spacing: -0.05rem;
          cursor: pointer;
      }
      .elsa-modal form button.primary:hover {
          background: linear-gradient(1deg,#29f4ff -46.11%,#5257ff 151.97%);
      }
      .elsa-modal form button.second {
          background-color: #FFF;
          width: 44rem;
          max-width: 100%;
          height: 3.2rem;
          border: none;
          border-radius: 0.8rem;
          color: #000;
          text-align: center;
          /* Speech Analyzer -> SF Pro/Title 6 -> Med */
          font-size: 2rem;
          font-family: SF Pro Display;
          font-weight: 500;
          line-height: 3.2rem;
          letter-spacing: -0.05rem;
          opacity: 0.30000001192092896;
          cursor: pointer;
      }
  
      @media (max-width: 768px) {
          .elsa-modal>div {
              gap: 1.6rem;
          }
          .elsa-modal h1 {
              font-size: 2.4rem;
              line-height: 3.2rem;
              padding: 0 1.6rem;
          }
          .elsa-modal p {
              font-size: 1.4rem;
              line-height: 2rem;
          }
          .elsa-modal form input {
              width: 28rem;
              line-height: 2rem;
              letter-spacing: -.025rem;
              padding: 0.8rem 1.6rem;
              border-radius: 0.4rem;
              font-size: 1.4rem;
          }
          .elsa-modal form button.primary {
              width: 28rem;
              height: 4rem;
              font-size: 1.6rem;
              line-height: 2rem;
              letter-spacing: -.025rem;
          }
          .forgot-password {
              width: 95%;
          }
          .forgot-password form .success-message {
              font-size: 1.2rem;
              line-height: 1.6rem;
              padding: 0.4rem 1.2rem;
              width: 25rem !important;
          }
          .forgot-password form .error-message {
              font-size: 1.6rem;
              font-weight: 500;
              line-height: 2.4rem;
              padding: 0.4rem 2.4rem;
              max-width: 22rem!important;
          }
          .forgot-password p {
              white-space: break-spaces !important;
          }
          .forgot-password form button.primary,
          .forgot-password form input {
              width: 23rem;
          }
          .forgot-password > div {
              padding: 0 1.6rem 2rem !important;
          }
          .remember-account {
              overflow: scroll;
              background-size: cover;
              background-position-x: -200px;
              width: 94%;
              height: 96%;
          }
          .remember-account > div {
              padding: 2.4rem 0rem 2.4rem !important;
              flex-direction: column-reverse !important;
              justify-content: space-evenly;
              gap: 4rem !important;
          }
          .remember-account .account-steps {
              gap: 5.6rem;
          }
          .remember-account .account-steps h2 {
              font-size: 2rem;
              line-height: 3.2rem;
              letter-spacing: 0.2rem;
          }
          .remember-account .account-steps .has_line::after {
              width: 2.4rem;
              height: 2px;
              margin-top: 8.5rem;
              margin-left: -5.3rem;
          }
          .remember-account .account-steps p {
              font-size: 1.8rem;
              line-height: 2.4rem;
              letter-spacing: -0.025rem;
          }
          .close_button {
              margin: 0.4rem 0.4rem 0 0;
          }
          .close_button img {
              width:2.4rem !important;
              height:2.4rem !important;
          }
      }
  </style>
  <style name="error modal">
      #message_modal {
          border-radius: 0;
          border: solid 1px orangered;
      }
      #message_modal > div {
          align-items: flex-start;
          padding: 1.5rem;
      }
      #message_modal > div form {
          align-self: flex-end;
          width: 10rem;
      }
      #message_modal > div form button {
          width: 10rem;
      }
  </style>
  <style name="validation text">
      p.validation {
          width: auto!important;
          display: block;
          color: red!important;
          font-size: 1rem!important;
          align-self: flex-start!important;
      }
      p.validation:before {
          position: relative!important;
          /*left: -1.5rem;*/
          content: "✖"!important;
          color: red!important;
      }
      #email_ask_validation {
          font-size: 1.4rem!important;;
      }
  </style>