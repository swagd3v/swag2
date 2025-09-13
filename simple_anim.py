# Simple text animation demo (no video output)
# This shows the animation concepts without requiring FFmpeg

import math
import time

# Basic video parameters
W, H = 1920, 1080
FPS = 30

# Easing functions
def lerp(a, b, t): 
    return a + (b - a) * t

def clamp01(x): 
    return max(0.0, min(1.0, x))

def ease_out_cubic(t):
    t = clamp01(t)
    return 1 - (1 - t) ** 3

def ease_in_out_quint(t):
    t = clamp01(t)
    if t < 0.5:
        return 16 * t**5
    t = 1 - ((-2 * t + 2)**5) / 2
    return t

def ease_out_back(t, s=1.70158):
    t = clamp01(t)
    return 1 + s * (t - 1)**3 + (t - 1)**2

# Keyframe interpolation
def interp_keyframes(frames, t):
    """ Interpolate value from keyframes: frames=[(time,value,ease_fn_or_None), ...]
    time in seconds; returns interpolated value + the applied easing between segment.
    Supports numeric values or (x,y) tuples.
    """
    if not frames:
        return 0
    # If t is before/after, clamp to ends
    if t <= frames[0][0]:
        return frames[0][1]
    if t >= frames[-1][0]:
        return frames[-1][1]

    # Find segment
    for i in range(len(frames)-1):
        t0, v0, e0 = frames[i]
        t1, v1, e1 = frames[i+1]
        if t0 <= t <= t1:
            # normalized progress
            denom = max(1e-8, (t1 - t0))
            u = (t - t0) / denom
            # choose easing from the right keyframe if given, else left, else linear
            ease = e1 or e0
            if ease is None:
                uu = u
            else:
                uu = ease(u)

            # tuple or scalar interpolation
            if isinstance(v0, (tuple, list)) and isinstance(v1, (tuple, list)):
                return tuple(lerp(v0[k], v1[k], uu) for k in range(len(v0)))
            else:
                return lerp(v0, v1, uu)
    return frames[-1][1]

# Scene configuration
SCENES = [
    {
        "text": "HELLO MAX",
        "duration": 3.5,
        "pos":      [(0.0, (W/2, H*1.2), ease_out_back), (1.0, (W/2, H*0.5), ease_out_cubic), (3.5, (W/2, H*0.5), None)],
        "scale":    [(0.0, 0.6, None), (1.0, 1.0, ease_out_cubic), (3.5, 1.0, None)],
        "rot":      [(0.0, 8, None), (1.0, 0, ease_out_cubic), (3.5, 0, None)],
        "opacity":  [(0.0, 0.0, None), (0.5, 1.0, ease_out_cubic), (3.5, 1.0, None)],
    },
    {
        "text": "CUSTOM PYTHON TEXT ANIMATION",
        "duration": 4.0,
        "pos":      [(0.0, (W*0.1, H*0.75), None), (4.0, (W*0.9, H*0.75), ease_in_out_quint)],
        "scale":    [(0.0, 1.0, None), (4.0, 1.0, None)],
        "rot":      [(0.0, 0, None), (4.0, 0, None)],
        "opacity":  [(0.0, 0.0, None), (0.6, 1.0, ease_out_cubic), (4.0, 1.0, None)],
    },
]

def demo_animation():
    """Demo the animation by printing keyframe values"""
    print("🎬 Text Animation Demo")
    print("=" * 50)
    
    total_duration = sum(s["duration"] for s in SCENES)
    print(f"Total duration: {total_duration} seconds")
    print(f"FPS: {FPS}")
    print(f"Resolution: {W}x{H}")
    print()
    
    # Demo each scene
    for i, scene in enumerate(SCENES):
        print(f"Scene {i+1}: '{scene['text']}'")
        print(f"Duration: {scene['duration']}s")
        
        # Sample keyframe values at different times
        for t in [0.0, 0.5, 1.0, 2.0, scene['duration']]:
            if t <= scene['duration']:
                pos = interp_keyframes(scene['pos'], t)
                scale = interp_keyframes(scene['scale'], t)
                rot = interp_keyframes(scene['rot'], t)
                opacity = interp_keyframes(scene['opacity'], t)
                
                print(f"  t={t:4.1f}s: pos={pos[0]:6.0f},{pos[1]:6.0f} scale={scale:.2f} rot={rot:4.1f}° opacity={opacity:.2f}")
        print()
    
    print("✅ Animation keyframes calculated successfully!")
    print("📝 To create actual video, install FFmpeg and run the original anim.py")

if __name__ == "__main__":
    demo_animation()
