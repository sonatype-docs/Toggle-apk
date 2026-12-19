package com.quicktoggles.android

import android.app.Activity
import android.content.ActivityNotFoundException
import android.content.Intent
import android.os.Bundle
import android.provider.Settings
import android.widget.Toast

class HotspotSettingsActivity : Activity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)

        try {
            startActivity(Intent(Settings.ACTION_TETHER_SETTINGS))
        } catch (_: ActivityNotFoundException) {
            try {
                startActivity(Intent(Settings.ACTION_SETTINGS))
                Toast.makeText(
                    this,
                    R.string.hotspot_settings_fallback,
                    Toast.LENGTH_LONG,
                ).show()
            } catch (_: ActivityNotFoundException) {
                Toast.makeText(
                    this,
                    R.string.hotspot_settings_unavailable,
                    Toast.LENGTH_LONG,
                ).show()
            }
        } finally {
            finish()
        }
    }
}
