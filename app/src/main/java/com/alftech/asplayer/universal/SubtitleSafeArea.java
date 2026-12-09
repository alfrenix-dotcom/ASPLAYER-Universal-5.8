package com.alftech.asplayer.universal;

/** Pure geometry: shrink only the subtitle plane into the safe viewport. */
final class SubtitleSafeArea {
    private SubtitleSafeArea(){}
    static void fit(int width,int height,int safeWidth,int safeHeight,int[] out){
        if(width<=0||height<=0||safeWidth<=0||safeHeight<=0)throw new IllegalArgumentException("invalid viewport");
        double scale=Math.min(1.0,Math.min((double)safeWidth/width,(double)safeHeight/height));
        out[0]=Math.max(1,(int)Math.floor(width*scale));
        out[1]=Math.max(1,(int)Math.floor(height*scale));
    }
}
