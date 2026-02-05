import type { StructureBuilder } from 'sanity/desk'

export const structure = (S: StructureBuilder) =>
  S.list()
    .title('Content')
    .items([
      // Menu Items Section
      S.listItem()
        .title('Menu Items')
        .schemaType('menuItem')
        .child(
          S.documentTypeList('menuItem')
            .title('All Menu Items')
            .defaultOrdering([{ field: '_createdAt', direction: 'desc' }])
        ),

      // Set Menus Section
      S.listItem()
        .title('Set Menus')
        .schemaType('setMenu')
        .child(
          S.documentTypeList('setMenu')
            .title('All Set Menus')
        ),

      // Party Packages Section
      S.listItem()
        .title('Party Packages')
        .schemaType('partyPackage')
        .child(
          S.documentTypeList('partyPackage')
            .title('All Party Packages')
        ),

      S.divider(),

      // Categories Section
      S.listItem()
        .title('Categories')
        .schemaType('category')
        .child(
          S.documentTypeList('category')
            .title('Menu Categories')
            .defaultOrdering([{ field: 'order', direction: 'asc' }])
        ),

      // Locations Section
      S.listItem()
        .title('Locations')
        .schemaType('location')
        .child(
          S.documentTypeList('location')
            .title('Restaurant Locations')
        ),

      S.divider(),

      // Quick Links - Menu by Category
      S.listItem()
        .title('Menu by Category')
        .child(
          S.list()
            .title('Categories')
            .items([
              S.listItem()
                .title('Breakfast Items')
                .child(
                  S.documentList()
                    .title('Breakfast Items')
                    .filter('_type == "menuItem" && category->slug.current == "breakfast"')
                ),
              S.listItem()
                .title('Lunch Items')
                .child(
                  S.documentList()
                    .title('Lunch Items')
                    .filter('_type == "menuItem" && category->slug.current == "lunch"')
                ),
              S.listItem()
                .title('Dinner Items')
                .child(
                  S.documentList()
                    .title('Dinner Items')
                    .filter('_type == "menuItem" && category->slug.current == "dinner"')
                ),
              S.listItem()
                .title('Snacks')
                .child(
                  S.documentList()
                    .title('Snacks')
                    .filter('_type == "menuItem" && category->slug.current == "snacks"')
                ),
            ])
        ),

      // Quick Links - Menu by Location
      S.listItem()
        .title('Menu by Location')
        .child(
          S.list()
            .title('Locations')
            .items([
              S.listItem()
                .title('Ceylon Restaurant Menu')
                .child(
                  S.documentList()
                    .title('Ceylon Restaurant Items')
                    .filter('_type == "menuItem" && "ceylon-restaurant" in locations[]->slug.current')
                ),
              S.listItem()
                .title('Ceylon Outlet Menu')
                .child(
                  S.documentList()
                    .title('Ceylon Outlet Items')
                    .filter('_type == "menuItem" && "ceylon-outlet" in locations[]->slug.current')
                ),
            ])
        ),
    ])
