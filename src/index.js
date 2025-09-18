const totalPrice = ({ price, discount, isInstallment, months }) => {
	const discountedPrice = price * (1 - discount / 100);
	if (isInstallment) {
		return discountedPrice / months;
	}
	return discountedPrice;
};
const price = totalPrice({
	price: 100000,
	discount: 25,
	isInstallment: true,
	months: 12,
});
console.log(price);
export {};
//# sourceMappingURL=index.js.map
