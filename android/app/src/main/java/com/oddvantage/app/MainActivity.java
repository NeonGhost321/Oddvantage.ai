package com.oddvantage.app;

import android.app.Activity;
import android.os.Bundle;
import android.view.Window;
import android.webkit.JavascriptInterface;
import android.webkit.WebChromeClient;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;

public class MainActivity extends Activity {
    private WebView web;
    private final OddVantageBackBridge backBridge = new OddVantageBackBridge();

    private class OddVantageBackBridge {
        private volatile boolean canHandleBack = false;

        @JavascriptInterface
        public void setBackHandler(boolean value) {
            canHandleBack = value;
        }

        boolean canHandleBack() {
            return canHandleBack;
        }
    }

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        requestWindowFeature(Window.FEATURE_NO_TITLE);

        web = new WebView(this);
        setContentView(web);
        web.setBackgroundColor(0xFF16181C);

        WebSettings settings = web.getSettings();
        settings.setJavaScriptEnabled(true);
        settings.setDomStorageEnabled(true);
        settings.setLoadWithOverviewMode(true);
        settings.setUseWideViewPort(true);
        settings.setBuiltInZoomControls(false);
        settings.setDisplayZoomControls(false);
        settings.setCacheMode(WebSettings.LOAD_NO_CACHE);

        web.addJavascriptInterface(backBridge, "OddVantageBridge");
        web.setWebViewClient(new WebViewClient());
        web.setWebChromeClient(new WebChromeClient());
        web.loadUrl("file:///android_asset/www/index.html");
    }

    @Override
    public void onBackPressed() {
        if (web != null && backBridge.canHandleBack()) {
            web.loadUrl("javascript:window.OddVantage && window.OddVantage.handleBack()");
            return;
        }
        if (web != null && web.canGoBack()) {
            web.goBack();
        } else {
            super.onBackPressed();
        }
    }
}
