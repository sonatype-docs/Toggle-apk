package com.quicktoggles.android

import android.app.PendingIntent
import android.appwidget.AppWidgetManager
import android.appwidget.AppWidgetProvider
import android.content.ComponentName
import android.content.Context
import android.content.Intent
import android.widget.RemoteViews

class QuickTogglesWidgetProvider : AppWidgetProvider() {
    override fun onUpdate(
        context: Context,
        appWidgetManager: AppWidgetManager,
        appWidgetIds: IntArray,
    ) {
        appWidgetIds.forEach { appWidgetId ->
            appWidgetManager.updateAppWidget(
                appWidgetId,
                createRemoteViews(context, appWidgetId),
            )
        }
    }

    override fun onEnabled(context: Context) {
        super.onEnabled(context)
        val manager = AppWidgetManager.getInstance(context)
        val ids = manager.getAppWidgetIds(
            ComponentName(context, QuickTogglesWidgetProvider::class.java),
        )
        onUpdate(context, manager, ids)
    }

    private fun createRemoteViews(context: Context, appWidgetId: Int): RemoteViews {
        val views = RemoteViews(context.packageName, R.layout.widget_quick_toggles)

        val hotspotIntent = Intent(context, HotspotSettingsActivity::class.java)
        val hotspotPendingIntent = PendingIntent.getActivity(
            context,
            appWidgetId * 2,
            hotspotIntent,
            PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE,
        )
        views.setOnClickPendingIntent(R.id.widget_hotspot_button, hotspotPendingIntent)

        val autoIntent =
            context.packageManager.getLaunchIntentForPackage(MainActivity.ANDROID_AUTO_PACKAGE)
                ?: Intent(context, MainActivity::class.java).apply {
                    putExtra(MainActivity.EXTRA_AUTO_NOT_FOUND, true)
                }
        autoIntent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
        val autoPendingIntent = PendingIntent.getActivity(
            context,
            appWidgetId * 2 + 1,
            autoIntent,
            PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE,
        )
        views.setOnClickPendingIntent(R.id.widget_auto_button, autoPendingIntent)

        return views
    }
}
