using XrmBedrock.SharedContext;

namespace Tests;

public class FieldNotesTests(XrmMockupFixture fixture) : TestBase(fixture)
{
    [Fact]
    public void CanReadInspectionSiteFromMockDataverse()
    {
        var site = new Account { Name = "Warehouse 04" };
        var id = AdminDao.Create(site);
        var stored = AdminDao.Retrieve<Account>(id, account => account.Name);

        Assert.Equal(site.Name, stored.Name);
    }
}
