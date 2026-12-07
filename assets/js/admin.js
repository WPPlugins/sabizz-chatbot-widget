document.addEventListener('DOMContentLoaded', function() {
    var testBtn = document.getElementById('sabizz-test-btn');
    var statusBadge = document.getElementById('sabizz-status-badge');
    var statusDesc = document.getElementById('sabizz-status-desc');
    var statusCard = document.getElementById('sabizz-status-card');
    var verifiedInput = document.getElementById('sabizz_is_verified');

    if (!testBtn) {
        return;
    }

    testBtn.addEventListener('click', function() {
        var urlInput = document.getElementById('sabizz_endpoint_url').value.trim();
        var botInput = document.getElementById('sabizz_bot_id').value.trim();

        if (!urlInput || !botInput) {
            alert('エンドポイントURLとBot IDの両方を入力してください。');
            return;
        }

        testBtn.disabled = true;
        testBtn.innerHTML = '⏳ 接続認証中...';

        var data = new FormData();
        data.append('action', 'sabizz_test_connection');
        data.append('nonce', sabizzChatbotAdmin.nonce);
        data.append('endpoint_url', urlInput);
        data.append('bot_id', botInput);

        fetch(sabizzChatbotAdmin.ajaxUrl, {
            method: 'POST',
            body: data
        })
        .then(function(res) { return res.json(); })
        .then(function(res) {
            testBtn.disabled = false;
            testBtn.innerHTML = '🔌 接続テストを実行';

            if (res.success) {
                statusBadge.textContent = '🟢 接続完了（認証OK・安全稼働中）';
                statusBadge.style.color = '#166534';
                statusDesc.textContent = res.data.message;
                statusCard.style.background = '#f0fdf4';
                statusCard.style.borderColor = '#bbf7d0';
                verifiedInput.value = '1';
                alert(res.data.message);
            } else {
                statusBadge.textContent = '🔴 接続失敗（エラー）';
                statusBadge.style.color = '#991b1b';
                statusDesc.textContent = res.data.message;
                statusCard.style.background = '#fef2f2';
                statusCard.style.borderColor = '#fecaca';
                verifiedInput.value = '0';
                alert(res.data.message);
            }
        })
        .catch(function(err) {
            testBtn.disabled = false;
            testBtn.innerHTML = '🔌 接続テストを実行';
            alert('通信エラーが発生しました: ' + err.message);
        });
    });
});
