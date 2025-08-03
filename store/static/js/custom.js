$(document).ready(function(){
   console.log("✅ custom.js loaded");






    $('.increment-btn').click(function(e){
        e.preventDefault();

        var inc_value = $(this).closest('.product_data').find('.qty-input').val();
        var value = parseInt(inc_value,10);
        value=isNaN(value) ? 0 : value;

        if (value < 10) {
            value++;
            $(this).closest('.product_data').find('.qty-input').val(value);
        }
    });
    //decrement-bn
     $('.decrement-btn').click(function(e){
        e.preventDefault();

        var dec_value = $(this).closest('.product_data').find('.qty-input').val();
        var value = parseInt(dec_value,10);
        value=isNaN(value) ? 0 : value;

        if (value > 1) {
            value--;
            $(this).closest('.product_data').find('.qty-input').val(value);
        }
    });




    //addtocartbtn


    $(document).on('click', '.addtocartbtn', function (e) {
        e.preventDefault();



        var product_id = $(this).closest('.product_data').find('.prod_id').val();
        var product_qty = $(this).closest('.product_data').find('.qty-input').val();
        var token = $('input[name=csrfmiddlewaretoken]').val();

        $.ajax({
            method: "POST",
            url: "/add-to-cart",  // ✅ This URL must match your Django `urls.py`
            data: {
                'product_id': product_id,
                'product_qty': product_qty,
                'csrfmiddlewaretoken': token
            },
            success: function (response) {
                console.log(response);
                alertify.success(response.status);
            }
        });
    });




    //update-cart-btn
     $(document).on('click', '.update-cart-btn', function (e) {
        e.preventDefault();



        var product_id = $(this).closest('.product_data').find('.prod_id').val();
        var product_qty = $(this).closest('.product_data').find('.qty-input').val();
        var token = $('input[name=csrfmiddlewaretoken]').val();

        $.ajax({
            method: "POST",
            url: "update_cart/",  // ✅ This URL must match your Django `urls.py`
            data: {
                'product_id': product_id,
                'product_qty': product_qty,
                'csrfmiddlewaretoken': token
            },
            success: function (response) {
                console.log(response);
                alertify.success(response.status);
            }
        });
    });

//delete-cart-btn

     $(document).on('click', '.delete-cart-item', function (e) {
        e.preventDefault();



        var product_id = $(this).closest('.product_data').find('.prod_id').val();

        var token = $('input[name=csrfmiddlewaretoken]').val();

        $.ajax({
            method: "POST",
            url: "delete-cart-item",  // ✅ This URL must match your Django `urls.py`
            data: {
                'product_id': product_id,

                'csrfmiddlewaretoken': token
            },
            success: function (response) {

                alertify.success(response.status)
                $('.cartdata').load(location.href+ " .cartdata")
            }
        });
    });

//addtowishlist
    $(document).on('click', '.addtowishlist', function (e) {
        e.preventDefault();



        var product_id = $(this).closest('.product_data').find('.prod_id').val();

        var token = $('input[name=csrfmiddlewaretoken]').val();

        $.ajax({
            method: "POST",
            url: '/add-to-wishlist/',  // ✅ This URL must match your Django `urls.py`
            data: {
                'product_id': product_id,

                'csrfmiddlewaretoken': token
            },
            success: function (response) {
                console.log(response);
                alertify.success(response.status);
            }
        });
    });


    //delete-wishlist-item

     $(document).on('click', '.delete-wishlist-item', function (e) {
        e.preventDefault();



        var product_id = $(this).closest('.product_data').find('.prod_id').val();

        var token = $('input[name=csrfmiddlewaretoken]').val();

        $.ajax({
            method: "POST",
            url: "delete-wishlist-item",  // ✅ This URL must match your Django `urls.py`
            data: {
                'product_id': product_id,

                'csrfmiddlewaretoken': token
            },
            success: function (response) {

                alertify.success(response.status)
                $('.wishdata').load(location.href+ " .wishdata")
            }
        });
    });
});






