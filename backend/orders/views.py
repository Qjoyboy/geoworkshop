from django.shortcuts import render

from django.db import transaction
from rest_framework import status
from rest_framework.response import Response
from rest_framework.views import APIView

from catalog.models import Product

from .models import Order, OrderItem


class OrderCreateView(APIView):

    def post(self, request):
        name = request.data.get("name")
        phone = request.data.get("phone")
        delivery_method = request.data.get("deliveryMethod")
        address = request.data.get("address", "")
        comment = request.data.get("comment", "")
        items = request.data.get("items")

        if not name or not phone or not delivery_method or not items:
            return Response(
                {"detail": "Не заполнены обязательные поля"},
                status=status.HTTP_400_BAD_REQUEST,
            )

        if delivery_method not in ("pickup", "courier"):
            return Response(
                {"detail": "Некорректный способ доставки"},
                status=status.HTTP_400_BAD_REQUEST,
            )

        if delivery_method == "courier" and not address:
            return Response(
                {"detail": "Для курьерской доставки нужен адрес"},
                status=status.HTTP_400_BAD_REQUEST,
            )

        try:
            with transaction.atomic():
                order = Order.objects.create(
                    name=name,
                    phone=phone,
                    delivery_method=delivery_method,
                    address=address,
                    comment=comment,
                )

                for item in items:
                    product_id = item.get("id")
                    qty = item.get("qty")

                    if not product_id or not qty:
                        raise ValueError("Некорректная позиция заказа")

                    product = Product.objects.get(slug=product_id)

                    OrderItem.objects.create(
                        order=order,
                        product=product,
                        product_name=product.name,
                        price=product.price,
                        qty=qty,
                    )

        except Product.DoesNotExist:
            return Response(
                {"detail": "Товар не найден"},
                status=status.HTTP_400_BAD_REQUEST,
            )

        except ValueError as e:
            return Response(
                {"detail": str(e)},
                status=status.HTTP_400_BAD_REQUEST,
            )

        return Response(
            {
                "ok": True,
                "id": order.id,
            },
            status=status.HTTP_201_CREATED,
        )