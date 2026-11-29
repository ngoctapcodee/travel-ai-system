package com.travelai.backend.marketplace.payment;

import com.travelai.backend.marketplace.entity.MarketplaceEnums.PaymentProviderType;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Component;
import org.springframework.web.server.ResponseStatusException;

import java.util.EnumMap;
import java.util.List;
import java.util.Map;

@Component
public class PaymentProviderRegistry {
    private final Map<PaymentProviderType, PaymentProvider> providers = new EnumMap<>(PaymentProviderType.class);

    public PaymentProviderRegistry(List<PaymentProvider> list) {
        for (PaymentProvider provider : list) {
            providers.put(provider.providerType(), provider);
        }
    }

    public PaymentProvider get(PaymentProviderType type) {
        PaymentProvider provider = providers.get(type);
        if (provider == null) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Unsupported payment provider: " + type);
        }
        return provider;
    }
}
