from django.db import models

from django.db import models

from catalog.models import Product


class Order(models.Model):
    class DeliveryMethod(models.TextChoices):
        PICKUP = "pickup", "Самовывоз"
        COURIER = "courier", "Курьер"

    class Status(models.TextChoices):
        NEW = "new", "Новый"
        CONFIRMED = "confirmed", "Подтверждён"
        SHIPPED = "shipped", "Отправлен"
        DONE = "done", "Завершён"
        CANCELLED = "cancelled", "Отменён"

    name = models.CharField(
        max_length=255,
        verbose_name="Имя",
    )

    phone = models.CharField(
        max_length=30,
        verbose_name="Телефон",
    )

    delivery_method = models.CharField(
        max_length=20,
        choices=DeliveryMethod.choices,
        verbose_name="Способ доставки",
    )

    address = models.TextField(
        blank=True,
        verbose_name="Адрес",
    )

    comment = models.TextField(
        blank=True,
        verbose_name="Комментарий",
    )

    status = models.CharField(
        max_length=20,
        choices=Status.choices,
        default=Status.NEW,
        verbose_name="Статус",
    )

    created_at = models.DateTimeField(
        auto_now_add=True,
        verbose_name="Дата создания",
    )

    def __str__(self):
        return f"Заказ №{self.pk} — {self.name}"

class OrderItem(models.Model):
    order = models.ForeignKey(
        Order,
        on_delete=models.CASCADE,
        related_name="items",
        verbose_name="Заказ",
    )

    product = models.ForeignKey(
        Product,
        on_delete=models.SET_NULL,
        null=True,
        verbose_name="Товар",
    )

    product_name = models.CharField(
        max_length=255,
        verbose_name="Название товара",
    )

    price = models.DecimalField(
        max_digits=10,
        decimal_places=2,
        verbose_name="Цена на момент заказа",
    )

    qty = models.PositiveIntegerField(
        verbose_name="Количество",
    )

    def __str__(self):
        return f"{self.product_name} × {self.qty}"