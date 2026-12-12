ARG IMAGE
FROM ${IMAGE}
# Refresh the system CA store and verify both CA bundles.
USER root
RUN apt-get update && apt-get install -y --no-install-recommends --only-upgrade ca-certificates && rm -rf /var/lib/apt/lists/* \
 && certifi_bundle="$(python3 -m certifi)" \
 && { status=0; \
      grep -qF MIICTjCCAdOgAwIBAgIKPPYHqWhwDtqLhDAKBggqhkjOPQQDAzBr \
        /etc/ssl/certs/ca-certificates.crt "$certifi_bundle" || status=$?; \
      test "$status" -eq 1; }
USER specter
