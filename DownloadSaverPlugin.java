package com.myanmar.babycare;

import android.content.ContentResolver;
import android.content.ContentValues;
import android.net.Uri;
import android.os.Build;
import android.os.Environment;
import android.provider.MediaStore;

import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;

import java.io.File;
import java.io.FileOutputStream;
import java.io.OutputStream;
import java.nio.charset.StandardCharsets;

/**
 * Saves a text file (JSON backup) into the phone's public Download/BabyCare folder.
 * Android 10+ uses MediaStore (no storage permission needed); older versions write directly.
 */
@CapacitorPlugin(name = "DownloadSaver")
public class DownloadSaverPlugin extends Plugin {

    @PluginMethod
    public void save(PluginCall call) {
        String name = call.getString("name");
        String data = call.getString("data");
        String mime = call.getString("mime", "application/json");
        if (name == null || data == null) {
            call.reject("name and data are required");
            return;
        }
        name = name.replaceAll("[^A-Za-z0-9._-]", "_");
        try {
            byte[] bytes = data.getBytes(StandardCharsets.UTF_8);
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) {
                ContentResolver resolver = getContext().getContentResolver();
                ContentValues values = new ContentValues();
                values.put(MediaStore.MediaColumns.DISPLAY_NAME, name);
                values.put(MediaStore.MediaColumns.MIME_TYPE, mime);
                values.put(MediaStore.MediaColumns.RELATIVE_PATH, Environment.DIRECTORY_DOWNLOADS + "/BabyCare");
                Uri uri = resolver.insert(MediaStore.Downloads.EXTERNAL_CONTENT_URI, values);
                if (uri == null) {
                    call.reject("Could not create file in Downloads");
                    return;
                }
                OutputStream os = resolver.openOutputStream(uri);
                if (os == null) {
                    call.reject("Could not open file for writing");
                    return;
                }
                try {
                    os.write(bytes);
                    os.flush();
                } finally {
                    os.close();
                }
            } else {
                File dir = new File(Environment.getExternalStoragePublicDirectory(Environment.DIRECTORY_DOWNLOADS), "BabyCare");
                if (!dir.exists() && !dir.mkdirs()) {
                    call.reject("Could not create Download/BabyCare folder");
                    return;
                }
                FileOutputStream os = new FileOutputStream(new File(dir, name));
                try {
                    os.write(bytes);
                    os.flush();
                } finally {
                    os.close();
                }
            }
            JSObject ret = new JSObject();
            ret.put("path", "Download/BabyCare/" + name);
            call.resolve(ret);
        } catch (Exception e) {
            call.reject("Save failed: " + e.getMessage());
        }
    }
}
