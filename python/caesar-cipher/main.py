def shift_text(message, shift_amount):
    """Shift alphabetic characters while preserving case and punctuation."""
    shifted_characters = []

    for character in message:
        if "a" <= character <= "z":
            base = ord("a")
            shifted = (ord(character) - base + shift_amount) % 26
            shifted_characters.append(chr(base + shifted))
        elif "A" <= character <= "Z":
            base = ord("A")
            shifted = (ord(character) - base + shift_amount) % 26
            shifted_characters.append(chr(base + shifted))
        else:
            shifted_characters.append(character)

    return "".join(shifted_characters)


def main():
    print("Caesar Cipher")
    print("1. Encrypt a message")
    print("2. Decrypt a message")

    choice = input("Choose an option (1 or 2): ").strip()
    if choice not in {"1", "2"}:
        print("Invalid option.")
        return

    message = input("Enter your message: ")
    raw_shift = input("Enter the shift amount: ").strip()

    try:
        shift_amount = int(raw_shift)
    except ValueError:
        print("The shift amount must be a whole number.")
        return

    if choice == "2":
        shift_amount = -shift_amount

    result = shift_text(message, shift_amount)
    action = "Encrypted" if choice == "1" else "Decrypted"
    print(f"{action} message: {result}")


if __name__ == "__main__":
    main()
