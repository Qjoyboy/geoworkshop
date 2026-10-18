from rest_framework import serializers

from .models import Product


class ProductSerializer(serializers.ModelSerializer):
    id = serializers.CharField(source="slug", read_only=True)

    desc = serializers.CharField(
        source="description",
        read_only=True,
    )

    price = serializers.DecimalField(
        max_digits=10,
        decimal_places=2,
        coerce_to_string=False,
    )

    oldPrice = serializers.DecimalField(
        source="old_price",
        max_digits=10,
        decimal_places=2,
        coerce_to_string=False,
        allow_null=True,
    )

    inStock = serializers.BooleanField(
        source="in_stock",
        read_only=True,
    )
    specs = serializers.SerializerMethodField()

    def get_specs(self, obj):
        return [[item.label, item.value] for item in obj.spec_items.all()]
    imageUrl = serializers.SerializerMethodField()

    def get_imageUrl(self, obj):
        if not obj.image:
            return None

        request = self.context.get("request")

        if request:
            return request.build_absolute_uri(obj.image.url)

        return obj.image.url
    images = serializers.SerializerMethodField()

    def get_images(self, obj):
        request = self.context.get('request')
        return [
            request.build_absolute_uri(img.image.url) if request else img.image.url
            for img in obj.images.all()
        ]


    
    class Meta:
        model = Product
        fields = (
            "id",
            "name",
            "type",
            "price",
            "oldPrice",
            "tripods",
            "inStock",
            "desc",
            "specs",
            "imageUrl",
            "images"
        )