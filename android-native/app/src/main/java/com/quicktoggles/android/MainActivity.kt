package com.quicktoggles.android

import android.app.Activity
import android.content.ActivityNotFoundException
import android.content.Intent
import android.os.Build
import android.os.Bundle
import android.provider.Settings
import android.view.View
import android.view.WindowInsets
import android.widget.Button
import android.widget.TextView
import android.widget.Toast

class MainActivity : Activity() {
    private lateinit var statusText: TextView

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContentView(R.layout.activity_main)
        applySystemBarInsets()

        statusText = findViewById(R.id.status_text)
        findViewById<Button>(R.id.hotspot_button).setOnClickListener {
            openHotspotSettings()
        }
        findViewById<Button>(R.id.android_auto_button).setOnClickListener {
            openAndroidAuto()
        }

        if (intent.getBooleanExtra(EXTRA_AUTO_NOT_FOUND, false)) {
            showStatus(getString(R.string.android_auto_not_found))
        }
    }

    private fun openHotspotSettings() {
        try {
            startActivity(Intent(Settings.ACTION_TETHER_SETTINGS))
        } catch (_: ActivityNotFoundException) {
            try {
                startActivity(Intent(Settings.ACTION_SETTINGS))
                showStatus(getString(R.string.hotspot_settings_fallback))
            } catch (_: ActivityNotFoundException) {
                showStatus(getString(R.string.hotspot_settings_unavailable))
            }
        }
    }

    private fun openAndroidAuto() {
        val launchIntent = packageManager.getLaunchIntentForPackage(ANDROID_AUTO_PACKAGE)
        if (launchIntent == null) {
            showStatus(getString(R.string.android_auto_not_found))
            return
        }

        try {
            startActivity(launchIntent)
            showStatus(getString(R.string.android_auto_steps))
        } catch (_: ActivityNotFoundException) {
            showStatus(getString(R.string.android_auto_not_found))
        }
    }

    private fun showStatus(message: String) {
        statusText.text = message
        statusText.visibility = View.VISIBLE
        Toast.makeText(this, message, Toast.LENGTH_LONG).show()
    }

    @Suppress("DEPRECATION")
    private fun applySystemBarInsets() {
        val root = findViewById<View>(R.id.root_container)
        root.setOnApplyWindowInsetsListener { view, insets ->
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.R) {
                val bars = insets.getInsets(WindowInsets.Type.systemBars())
                view.setPadding(bars.left, bars.top, bars.right, bars.bottom)
            } else {
                view.setPadding(
                    insets.systemWindowInsetLeft,
                    insets.systemWindowInsetTop,
                    insets.systemWindowInsetRight,
                    insets.systemWindowInsetBottom,
                )
            }
            insets
        }
        root.requestApplyInsets()
    }

    companion object {
        const val ANDROID_AUTO_PACKAGE = "com.google.android.projection.gearhead"
        const val EXTRA_AUTO_NOT_FOUND = "com.quicktoggles.android.AUTO_NOT_FOUND"
    }
}
