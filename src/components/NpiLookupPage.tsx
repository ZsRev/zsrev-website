      const response = await fetch(`https://npi.zsrev.com/?version=2.1&number=${encodeURIComponent(clean)}`);
      const raw = (await response.json()) as any;

      if (!response.ok) {
        setResult(null);
        setErrorMessage(raw?.error || 'Unable to reach the CMS NPPES registry right now. Please try again.');
        return;
      }

      const first = raw?.results?.[0];
      if (!raw?.result_count || !first) {
        setResult(null);
        setErrorMessage(`No matching NPI record found in the CMS NPPES registry for NPI ${clean}.`);
        return;
      }

      const b = first.basic || {};
      const isOrg = first.enumeration_type === 'NPI-2' || !!b.organization_name;
      const providerName = isOrg
        ? (b.organization_name || 'Unnamed Organization')
        : [b.first_name, b.middle_name, b.last_name, b.credential].filter(Boolean).join(' ').replace(/\s+/g, ' ').trim() || 'Unnamed Provider';

      const addrs = Array.isArray(first.addresses) ? first.addresses : [];
      const toAddr = (a: any): NpiAddress => ({
        line1: a?.address_1 || '',
        cityStateZip: [a?.city, a?.state, a?.postal_code].filter(Boolean).join(', ').replace(/, ([^,]*)$/, ' '),
        phone: a?.telephone_number || '',
        purpose: a?.address_purpose || '',
      });
      const practiceAddr = addrs.find((a: any) => a.address_purpose === 'LOCATION');
      const billingAddr = addrs.find((a: any) => a.address_purpose === 'MAILING') || practiceAddr;
      const taxs = Array.isArray(first.taxonomies) ? first.taxonomies : [];
      const primaryTax = taxs.find((x: any) => x.primary) || taxs[0];

      const mapped: NpiLookupResult = {
        found: true,
        npi: first.number || clean,
        enumerationType: isOrg ? 'Organization' : 'Individual',
        status: b.status || 'A',
        providerName,
        primaryTaxonomy: primaryTax
          ? { code: primaryTax.code || '', desc: primaryTax.desc || '', state: primaryTax.state || '', license: primaryTax.license || '' }
          : null,
        taxonomies: taxs.map((x: any) => ({ code: x.code || '', desc: x.desc || '', primary: !!x.primary, state: x.state || '', license: x.license || '' })),
        billingAddress: billingAddr ? toAddr(billingAddr) : null,
        practiceAddress: practiceAddr ? toAddr(practiceAddr) : null,
      };

      setResult(mapped);
