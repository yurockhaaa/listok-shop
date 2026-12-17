package listok

import (
	"fmt"
	"net/mail"
	"regexp"
	"strings"
)

// CartItem описывает позицию корзины. Price задаётся в целых рублях.
type CartItem struct {
	Name     string
	Price    int64
	Quantity int
}

// CalculateOrderTotal считает сумму заказа с промокодами PAPER10 (10%) и NOTE5 (5%).
func CalculateOrderTotal(items []CartItem, promoCode string) (int64, error) {
	var subtotal int64
	if len(items) == 0 {
		return 0, fmt.Errorf("корзина пуста")
	}
	for _, item := range items {
		if item.Price < 0 || item.Quantity < 1 {
			return 0, fmt.Errorf("некорректная позиция корзины: %q", item.Name)
		}
		subtotal += item.Price * int64(item.Quantity)
	}
	discount := int64(0)
	switch strings.ToUpper(strings.TrimSpace(promoCode)) {
	case "":
	case "PAPER10":
		discount = 10
	case "NOTE5":
		discount = 5
	default:
		return 0, fmt.Errorf("неизвестный промокод")
	}
	return subtotal - subtotal*discount/100, nil
}

// ValidateContact проверяет контактные данные перед оформлением заказа.
func ValidateContact(name, email, phone string) error {
	if len([]rune(strings.TrimSpace(name))) < 2 {
		return fmt.Errorf("укажите имя (не менее двух символов)")
	}
	if _, err := mail.ParseAddress(strings.TrimSpace(email)); err != nil {
		return fmt.Errorf("укажите корректный адрес электронной почты")
	}
	digits := regexp.MustCompile(`\d`).FindAllString(phone, -1)
	if len(digits) < 10 || len(digits) > 15 {
		return fmt.Errorf("номер телефона должен содержать от 10 до 15 цифр")
	}
	if !regexp.MustCompile(`^[+0-9()\-\s]+$`).MatchString(strings.TrimSpace(phone)) {
		return fmt.Errorf("номер телефона содержит недопустимые символы")
	}
	return nil
}
