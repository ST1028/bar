const { 
  response, 
  errorResponse, 
  queryItems 
} = require('/opt/nodejs/utils');

const TABLE_NAME = process.env.TABLE_NAME;

exports.handler = async (event) => {
  try {
    // Handle CORS preflight
    if (event.httpMethod === 'OPTIONS') {
      return response(200, {});
    }
    
    if (event.httpMethod === 'GET') {
      return await getMenus();
    }

    return errorResponse(405, 'Method not allowed');
  } catch (error) {
    console.error('Error:', error);
    return errorResponse(500, 'Internal server error');
  }
};

const getMenus = async () => {
  try {
    console.log('Getting menus from DynamoDB...');
    
    // Get menu categories
    const categories = await queryItems(TABLE_NAME, {
      expression: '#pk = :pk AND begins_with(#sk, :sk)',
      names: { '#pk': 'pk', '#sk': 'sk' },
      values: { ':pk': 'TENANT#PUBLIC', ':sk': 'CATEGORY#' },
    });

    console.log(`Found ${categories.length} categories`);

    // Get all menu items
    const menuItems = await queryItems(TABLE_NAME, {
      expression: '#pk = :pk AND begins_with(#sk, :sk)',
      names: { '#pk': 'pk', '#sk': 'sk' },
      values: { ':pk': 'TENANT#PUBLIC', ':sk': 'MENU#' },
    });

    // Group menu items by category
    const menusByCategory = categories.map(category => ({
      id: category.categoryId,
      name: category.name,
      nameEn: category.nameEn,
      order: category.order,
      thumbnail: category.thumbnail,
      imageUrl: category.imageUrl,
      description: category.description,
      visible: category.isActive,
      isActive: category.isActive,
      items: menuItems
        .filter(item => item.categoryId === category.categoryId && item.isActive)
        .map(item => ({
          id: item.menuId,
          name: item.name,
          price: item.price,
          description: item.description,
          recipe: item.recipe,
          thumbnail: item.thumbnail,
          categoryId: item.categoryId,
          isRemarksRequired: item.isRemarksRequired,
          availableBlends: item.availableBlends || [],
        }))
        .sort((a, b) => a.name.localeCompare(b.name)),
    }))
    .filter(category => category.isActive)
    .sort((a, b) => a.order - b.order);

    // Customers need only active choices referenced by the visible menu.
    const referenced = new Set(menusByCategory.flatMap(category =>
      category.items.flatMap(item => item.availableBlends)
    ));
    let blends = [];
    if (referenced.size) {
      try {
        const rows = await queryItems(TABLE_NAME, {
          expression: '#pk = :pk AND begins_with(#sk, :sk)',
          names: { '#pk': 'pk', '#sk': 'sk' },
          values: { ':pk': 'TENANT#PUBLIC', ':sk': 'BLEND#' },
        });
        blends = rows
          .filter(row => referenced.has(row.blendId) && row.isActive !== false)
          .sort((a, b) => (a.order || 0) - (b.order || 0))
          .map(({ blendId, name, description }) => ({ id: blendId, name, description, isActive: true }));
      } catch (error) {
        console.error('Menu blend lookup failed:', error.name);
        // Allow other drinks to remain available during a transient read failure.
        blends = null;
      }
    }
    return response(200, { categories: menusByCategory, blends });
  } catch (error) {
    console.error('Error getting menus:', error);
    throw error;
  }
};