from django.db import models
from django.utils.text import slugify
import unidecode

class Product(models.Model):
    class ProductType(models.TextChoices):
        ANGULAR = "angular", "Угловой"
        ROTARY = "rotary", "Поворотный"

    name = models.CharField(
        max_length=255,
        verbose_name="Название",
    )

    slug = models.SlugField(
        max_length=255,
        unique=True,
        blank=True,
        verbose_name="Slug",
    )

    type = models.CharField(
        max_length=20,
        choices=ProductType.choices,
        verbose_name="Тип",
    )

    price = models.DecimalField(
        max_digits=10,
        decimal_places=2,
        verbose_name="Цена",
    )

    old_price = models.DecimalField(
        max_digits=10,
        decimal_places=2,
        null=True,
        blank=True,
        verbose_name="Старая цена",
    )

    tripods = models.PositiveIntegerField(
        verbose_name="Количество треног",
    )

    in_stock = models.BooleanField(
        default=True,
        verbose_name="В наличии",
    )

    description = models.TextField(
        verbose_name="Описание",
    )

    image = models.ImageField(
        upload_to="products/",
        verbose_name="Изображение",
    )

    def __str__(self):
        return self.name
    
    def save(self, *args, **kwargs):
        if not self.slug:
            base_slug = slugify(unidecode(self.name))
            slug = base_slug
            counter = 1
            while Product.objects.filter(slug=slug).exclude(pk=self.pk).exists():
                counter += 1
                slug = f"{base_slug}-{counter}"
            self.slug = slug
        super().save(*args, **kwargs)

class ProductImage(models.Model):
    product = models.ForeignKey(
        Product,
        related_name="images",
        on_delete=models.CASCADE,
        verbose_name="Товар",
    )

    image = models.ImageField(
        upload_to="products/gallery/",
        verbose_name="Изображение",
    )

    order = models.PositiveIntegerField(
        default=0,
        verbose_name="Порядок",
    )

    class Meta:
        ordering = ["order"]
        verbose_name = "Фото товара"
        verbose_name_plural = "Фото товара"

    def __str__(self):
        return f"{self.product.name} — фото {self.order}"

class ProductSpec(models.Model):
    product = models.ForeignKey(
        Product,
        related_name="spec_items",
        on_delete=models.CASCADE,
        verbose_name="Товар",
    )
    label = models.CharField(max_length=100, verbose_name="Характеристика", null=True, blank=True)
    value = models.CharField(max_length=255, verbose_name="Значение", null=True, blank=True)

    class Meta:
        ordering = ["id"]
        verbose_name = "Характеристика товара"
        verbose_name_plural = "Характеристики товара"

    def __str__(self):
        return f"{self.label}: {self.value}"