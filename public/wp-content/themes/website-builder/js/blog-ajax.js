jQuery(document).ready(function($) {
    $('#load-more-btn').on('click', function(e) {
        e.preventDefault();

        var $button = $(this);
        var currentPage = parseInt($button.data('page'));
        var maxPages = parseInt($button.data('max-pages'));
        var category = $button.data('category');
        var search = $button.data('search');
        $button.text('Loading...').prop('disabled', true);

        $.ajax({
            url: website-builder_ajax_obj.ajax_url,
            type: 'POST',
            data: {
                action: 'load_more_posts',
                page: currentPage,
                category: category,
                search: search
            },
            success: function(response) {
                if (response.trim() !== '') {
                    $('#blog-posts-container').append(response);               
                    currentPage++;
                    $button.data('page', currentPage);
                    $button.text('View More').prop('disabled', false);
                    if (currentPage >= maxPages) {
                        $button.parent('.ui-view-more-row').remove();
                    }
                } else {
                    $button.parent('.ui-view-more-row').remove();
                }
            },
            error: function() {
                $button.text('View More').prop('disabled', false);
            }
        });
    });
});