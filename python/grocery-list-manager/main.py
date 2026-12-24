def find_item_index(items, search_term):
    """Return the index of the first matching item, ignoring case."""
    search_term = search_term.strip().casefold()
    for index, item in enumerate(items):
        if item.casefold() == search_term:
            return index
    return -1


def show_items(items):
    if not items:
        print("\nYour grocery list is empty.")
        return

    print("\nGrocery List")
    for number, item in enumerate(items, start=1):
        print(f"{number}. {item}")


def main():
    grocery_list = ["eggs", "bread", "milk", "cheese"]

    while True:
        print("\nGrocery List Manager")
        print("1. Add an item")
        print("2. View the list")
        print("3. Sort the list")
        print("4. Remove an item")
        print("5. Count items")
        print("6. Replace an item")
        print("7. Quit")

        choice = input("Choose an option (1-7): ").strip()

        if choice == "1":
            item = input("Enter the item to add: ").strip()
            if item:
                grocery_list.append(item)
                print(f"Added: {item}")
            else:
                print("Please enter an item name.")

        elif choice == "2":
            show_items(grocery_list)

        elif choice == "3":
            grocery_list.sort(key=str.casefold)
            print("Your grocery list has been sorted.")
            show_items(grocery_list)

        elif choice == "4":
            item = input("Enter the item to remove: ").strip()
            index = find_item_index(grocery_list, item)
            if index >= 0:
                removed = grocery_list.pop(index)
                print(f"Removed: {removed}")
            else:
                print("That item was not found.")

        elif choice == "5":
            print(f"You have {len(grocery_list)} item(s) on your list.")

        elif choice == "6":
            old_item = input("Enter the item to replace: ").strip()
            index = find_item_index(grocery_list, old_item)
            if index < 0:
                print("That item was not found.")
                continue

            new_item = input("Enter the replacement item: ").strip()
            if new_item:
                grocery_list[index] = new_item
                print(f"Replaced {old_item} with {new_item}.")
            else:
                print("The replacement cannot be empty.")

        elif choice == "7":
            print("Goodbye!")
            break

        else:
            print("Invalid option. Please choose a number from 1 to 7.")


if __name__ == "__main__":
    main()
