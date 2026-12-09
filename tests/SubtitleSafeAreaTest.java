package com.alftech.asplayer.universal;
final class SubtitleSafeAreaTest {
    public static void main(String[] args){
        int[] out=new int[2];
        check(1920,1080,1500,650,out);
        check(2496,1404,1500,650,out);
        check(1260,550,1500,650,out);
        check(1080,1920,600,1200,out);
        SubtitleSafeArea.fit(1260,550,1500,650,out);
        if(out[0]!=1260||out[1]!=550)throw new AssertionError("must not enlarge");
        System.out.println("PASS: safe subtitle bounds, proportional shrinking and no extra enlargement");
    }
    static void check(int w,int h,int sw,int sh,int[] out){
        SubtitleSafeArea.fit(w,h,sw,sh,out);
        if(out[0]>sw||out[1]>sh||out[0]>w||out[1]>h||out[0]<1||out[1]<1)throw new AssertionError("bounds");
        if(Math.abs((double)out[0]/w-(double)out[1]/h)>1.0/w+1.0/h)throw new AssertionError("aspect");
    }
}
