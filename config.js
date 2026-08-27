window.EXIM_CONFIG = {
  // Ustaw true po skonfigurowaniu Microsoft Entra ID i skoroszytu SharePoint.
  useSharePointExcel: false,
  tenantId: "WPISZ_TENANT_ID",
  clientId: "WPISZ_CLIENT_ID_APLIKACJI",
  graphRowsUrl: "https://graph.microsoft.com/v1.0/sites/WPISZ_SITE_ID/drives/WPISZ_DRIVE_ID/items/WPISZ_ITEM_ID/workbook/tables/Rezydenci/rows",
  fallbackJson: "residents.json"
};
