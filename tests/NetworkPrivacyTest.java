package com.alftech.asplayer.universal;
import java.net.*;
import javax.net.ssl.SSLException;
final class NetworkPrivacyTest {
    public static void main(String[] args) throws Exception {
        HttpURLConnection c=(HttpURLConnection)new URL("http://example.invalid/player_api.php").openConnection();
        NetworkPrivacy.disableCredentialCaching(c);
        if(c.getUseCaches() || !c.getRequestProperty("Cache-Control").contains("no-store"))throw new AssertionError("cache");
        String secret="secret-test-value";
        for(Exception e:new Exception[]{new Exception(secret),new SocketTimeoutException(secret),new UnknownHostException(secret),new SSLException(secret),new SecurityException(secret)}) {
            if(NetworkPrivacy.safeError(e,0).contains(secret))throw new AssertionError("secret leak");
        }
        if(!"Server HTTP 401".equals(NetworkPrivacy.safeError(new Exception(secret),401)))throw new AssertionError("status");
        System.out.println("PASS: no credential cache and safe errors");
    }
}
