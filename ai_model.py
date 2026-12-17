from transformers import pipeline


# ==========================================================
# WASTEWISE AI VISION MODEL
# ==========================================================

print("Loading WasteWise AI vision model...")


classifier = pipeline(
    "zero-shot-image-classification",
    model="openai/clip-vit-base-patch32"
)


print("WasteWise AI vision model loaded.")


# ==========================================================
# WASTE LABELS
# ==========================================================

WASTE_LABELS = [

    "plastic bottle",

    "plastic container",

    "plastic bag",

    "paper",

    "cardboard",

    "metal can",

    "metal object",

    "glass bottle",

    "glass container",

    "electronic waste",

    "mobile phone",

    "computer component",

    "textile or cloth",

    "food waste",

    "organic waste",

    "wood",

    "rubber",

    "construction waste"

]


# ==========================================================
# IDENTIFY WASTE
# ==========================================================

def identify_waste(image):

    results = classifier(
        image,
        candidate_labels=WASTE_LABELS
    )


    best_result = results[0]


    return {

        "label":
            best_result["label"],

        "confidence":
            round(
                best_result["score"] * 100,
                2
            )

    }