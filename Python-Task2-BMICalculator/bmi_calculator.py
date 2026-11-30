def get_positive_number(prompt):
    """Keep asking until the user enters a valid positive number."""
    while True:
        value = input(prompt).strip()
        try:
            number = float(value)
        except ValueError:
            print("Error: please enter a number (for example 70 or 1.75).")
            continue
        if number <= 0:
            print("Error: the value must be greater than zero.")
            continue
        return number


def calculate_bmi(weight_kg, height_m):
    return weight_kg / (height_m ** 2)


def classify_bmi(bmi):
    if bmi < 18.5:
        return "Underweight"
    elif bmi < 25:
        return "Normal"
    elif bmi < 30:
        return "Overweight"
    else:
        return "Obese"


def main():
    print("=== BMI Calculator ===")
    weight = get_positive_number("Enter your weight in kg: ")
    height = get_positive_number("Enter your height in meters (e.g. 1.75): ")

    bmi = calculate_bmi(weight, height)
    category = classify_bmi(bmi)

    print(f"\nYour BMI is {bmi:.2f}")
    print(f"Category: {category}")


if __name__ == "__main__":
    main()