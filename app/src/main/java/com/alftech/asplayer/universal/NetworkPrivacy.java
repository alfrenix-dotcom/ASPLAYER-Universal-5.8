package com.alftech.asplayer.universal;

import java.net.HttpURLConnection;
import java.net.SocketTimeoutException;
import java.net.UnknownHostException;
import javax.net.ssl.SSLException;

/** Reduces credential exposure in local HTTP caches and diagnostics. Does not encrypt HTTP. */
final class NetworkPrivacy {
    private NetworkPrivacy() {}
    static void disableCredentialCaching(HttpURLConnection connection) {
        connection.setUseCaches(false);
        connection.setRequestProperty("Cache-Control", "no-store, no-cache");
        connection.setRequestProperty("Pragma", "no-cache");
    }
    static String safeError(Exception error,int status) {
        if(status>=300 && status<=599)return "Server HTTP "+status;
        if(error instanceof SocketTimeoutException)return "Connection timeout";
        if(error instanceof UnknownHostException)return "Server not found";
        if(error instanceof SSLException)return "TLS connection failed";
        if(error instanceof SecurityException)return "Request not allowed";
        return "Connection error";
    }
}
