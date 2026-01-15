// Quick script to check Vendas_2 table data
(async () => {
    const { createClient } = await import('@supabase/supabase-js');

    const SUPABASE_URL = 'https://rivyrupuoaxmecidlzsb.supabase.co';
    const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJpdnlydXB1b2F4bWVjaWRsenNiIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjgyMjM4ODYsImV4cCI6MjA4Mzc5OTg4Nn0.d_VoH1geJQMruwYgvh0BHIIE1sZCEa0xNsbGGyYPFR8';

    const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

    console.log('Checking Vendas_2 table...\n');

    // Try to fetch data from Vendas_2
    const { data, error } = await supabase
        .from('Vendas_2')
        .select('*')
        .limit(5);

    if (error) {
        console.error('Error fetching Vendas_2:', error.message);
        console.error('Full error:', JSON.stringify(error, null, 2));
    } else {
        console.log(`Found ${data.length} rows in Vendas_2`);
        if (data.length > 0) {
            console.log('\nFirst row columns:', Object.keys(data[0]));
            console.log('\nFirst row data:', JSON.stringify(data[0], null, 2));
        } else {
            console.log('Table is empty!');
        }
    }

    // Also check what tables are available
    console.log('\n\nChecking available tables...');
    const tables = ['Marketing_2', 'Vendas_2', 'Dados', 'Logins Even'];

    for (const table of tables) {
        const { data: tableData, error: tableError } = await supabase
            .from(table)
            .select('*', { count: 'exact', head: true });

        if (!tableError) {
            console.log(`✓ ${table} exists`);
        } else {
            console.log(`✗ ${table} not found or error: ${tableError.message}`);
        }
    }
})().catch(console.error);
