$(document).ready(function() {
    
    // --------------------------------------------------------------------
    // 1. وظيفة إظهار إشعارات Toast
    // --------------------------------------------------------------------
    /**
     * تُظهر إشعار Toast مخصصًا.
     */
    window.showToast = function(message, type = 'info') {
        var $toast = $('#liveToast');
        var $toastHeader = $toast.find('.toast-header');

        $toast.find('.toast-body').html(message);
        var toastEl = document.getElementById('liveToast');
        var toast = new bootstrap.Toast(toastEl);
        toast.show();
    }

    // --------------------------------------------------------------------
    // 3. وظيفة تحميل Modal باستخدام Templates (تجنب Ajax)
    // --------------------------------------------------------------------
    /**
     * تقوم بفتح نافذة Modal ونسخ محتواها من وسم <template> الداخلي.
     */
    function loadModalContent(linkId, modalId, templateId, loadingMessage) {
        $(linkId).click(function(e) {
            e.preventDefault();
            var $modalBody = $(modalId).find('.modal-body');
            var $template = $(templateId).html(); // جلب محتوى Template
            
            // 1. عرض رسالة التحميل المؤقتة (للحفاظ على الوظيفة السابقة)
            $modalBody.html('<p class="text-center text-dark"><i class="fas fa-spinner fa-spin me-2"></i>' + loadingMessage + '</p>');

            // 2. فتح الـ Modal
            var currentModal = new bootstrap.Modal(document.getElementById(modalId.substring(1)));
            currentModal.show();
            
            // 3. إظهار المحتوى بعد تأخير بسيط لمحاكاة التحميل (0.5 ثانية)
            setTimeout(function() {
                $modalBody.html($template);
                showToast('✅ تم تحميل النموذج بنجاح.', 'success');
            }, 500); 
        });
    }

    // تطبيق الدالة على نافذة التسجيل (Modal 1)
    loadModalContent('#registerLink', '#registerModal', '#registerFormTemplate', 'جاري تحميل نموذج التسجيل...');

    // تطبيق الدالة على نافذة استعادة كلمة المرور (Modal 2)
    loadModalContent('#forgotPasswordLink', '#forgotModal', '#forgotFormTemplate', 'جاري تحميل نموذج استعادة كلمة المرور...');

});