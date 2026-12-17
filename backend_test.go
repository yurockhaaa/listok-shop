package listok

import "testing"

func TestCalculateOrderTotal(t *testing.T) {
	got, err := CalculateOrderTotal([]CartItem{{Name: "Блокнот", Price: 500, Quantity: 2}}, "PAPER10")
	if err != nil || got != 900 {
		t.Fatalf("got %d, err %v", got, err)
	}
}

func TestValidateContact(t *testing.T) {
	if err := ValidateContact("Анна", "anna@example.com", "+7 (999) 123-45-67"); err != nil {
		t.Fatal(err)
	}
}
