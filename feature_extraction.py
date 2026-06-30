import numpy as np

# =====================================================
# JOINT PAIRS (COCO Keypoints)
# =====================================================

JOINT_PAIRS = [
    (5, 7, 9, 6, 8, 10),      # Elbow
    (11, 5, 7, 12, 6, 8),     # Shoulder
    (5, 11, 13, 6, 12, 14),   # Hip
    (11, 13, 15, 12, 14, 16)  # Knee
]

# =====================================================
# HITUNG SUDUT
# =====================================================

def calc_angle(p1, p2, p3):
    """
    Menghitung sudut pada titik p2.
    Return -1 jika salah satu titik tidak valid.
    """

    if np.any(p1 == 0) or np.any(p2 == 0) or np.any(p3 == 0):
        return -1.0

    v1 = p1 - p2
    v2 = p3 - p2

    cos_angle = np.dot(v1, v2) / (
        np.linalg.norm(v1) *
        np.linalg.norm(v2) +
        1e-8
    )

    cos_angle = np.clip(cos_angle, -1.0, 1.0)

    angle = np.degrees(np.arccos(cos_angle))

    return angle


# =====================================================
# MAX MIN ANGLE
# =====================================================

def get_max_min_angles(left_angle, right_angle):

    if left_angle < 0 and right_angle < 0:
        return -1.0, -1.0

    if left_angle < 0:
        return right_angle, -1.0

    if right_angle < 0:
        return left_angle, -1.0

    return max(left_angle, right_angle), min(left_angle, right_angle)


# =====================================================
# FEATURE EXTRACTION (62 FITUR)
# =====================================================

def extract_features(keypoints):
    """
    Parameters
    ----------
    keypoints : ndarray (17,3)

    Format:
    [
        [x, y, conf],
        ...
    ]

    Return
    ------
    ndarray (62,)
    """

    kp_xy = keypoints[:, :2]
    kp_conf = keypoints[:, 2]

    # ----------------------------
    # Hip & Shoulder Center
    # ----------------------------

    hip_center = (
        kp_xy[11] +
        kp_xy[12]
    ) / 2

    shoulder_center = (
        kp_xy[5] +
        kp_xy[6]
    ) / 2

    torso_length = np.linalg.norm(
        shoulder_center - hip_center
    )

    if torso_length < 1e-5:
        return None

    # ----------------------------
    # Spatial Feature
    # ----------------------------

    shoulder_width = np.linalg.norm(
        kp_xy[5] - kp_xy[6]
    )

    norm_shoulder_width = (
        shoulder_width /
        (torso_length + 1e-8)
    )

    dx = shoulder_center[0] - hip_center[0]
    dy = shoulder_center[1] - hip_center[1]

    spine_angle = np.degrees(
        np.arctan2(dy, dx)
    )

    norm_spine_angle = spine_angle / 180.0

    left_leg = (
        np.linalg.norm(kp_xy[11] - kp_xy[13]) +
        np.linalg.norm(kp_xy[13] - kp_xy[15])
    )

    right_leg = (
        np.linalg.norm(kp_xy[12] - kp_xy[14]) +
        np.linalg.norm(kp_xy[14] - kp_xy[16])
    )

    avg_leg = (left_leg + right_leg) / 2

    bone_ratio = torso_length / (avg_leg + 1e-8)

    spatial_features = np.array([
        norm_shoulder_width,
        norm_spine_angle,
        bone_ratio
    ], dtype=np.float32)

    # ----------------------------
    # Normalized XY
    # ----------------------------

    norm_xy = (
        kp_xy - hip_center
    ) / torso_length

    conf_feat = np.clip(
        kp_conf,
        0,
        1
    )

    # ----------------------------
    # Angle Features
    # ----------------------------

    angle_features = []

    for (
        iL,
        jL,
        kL,
        iR,
        jR,
        kR
    ) in JOINT_PAIRS:

        left_angle = calc_angle(
            kp_xy[iL],
            kp_xy[jL],
            kp_xy[kL]
        )

        right_angle = calc_angle(
            kp_xy[iR],
            kp_xy[jR],
            kp_xy[kR]
        )

        max_angle, min_angle = get_max_min_angles(
            left_angle,
            right_angle
        )

        angle_features.append(
            max_angle / 180 if max_angle >= 0 else -1
        )

        angle_features.append(
            min_angle / 180 if min_angle >= 0 else -1
        )

    angle_features = np.array(
        angle_features,
        dtype=np.float32
    )

    # ----------------------------
    # Final Feature (62)
    # ----------------------------

    features = np.concatenate([
        norm_xy.flatten(),     # 34
        conf_feat,             # 17
        angle_features,        # 8
        spatial_features       # 3
    ])

    return features.astype(np.float32)