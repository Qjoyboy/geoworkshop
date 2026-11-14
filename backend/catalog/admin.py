from django.contrib import admin
from image_uploader_widget.admin import ImageUploaderInline

from catalog.models import Product, ProductImage, ProductSpec

class ProductImageInline(ImageUploaderInline):
    model = ProductImage

class ProductSpecInline(admin.TabularInline):
    model = ProductSpec
    extra = 1


class ProductAdmin(admin.ModelAdmin):
    inlines = [ProductSpecInline, ProductImageInline]


admin.site.register(Product, ProductAdmin)