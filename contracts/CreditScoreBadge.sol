// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import "@openzeppelin/contracts/token/ERC721/extensions/ERC721URIStorage.sol";
import "@openzeppelin/contracts/access/Ownable.sol";
import "@openzeppelin/contracts/utils/cryptography/ECDSA.sol";
import "@openzeppelin/contracts/utils/cryptography/MessageHashUtils.sol";

/// @title CreditScoreBadge
/// @notice Non-transferable badge for CREDITSCORE attestations on Avalanche Fuji.
/// @dev MVP contract. Store only riskBand + scoreHash, not sensitive raw scoring data.
contract CreditScoreBadge is ERC721URIStorage, Ownable {
    using ECDSA for bytes32;

    address public signer;
    uint256 public nextTokenId;

    mapping(address => uint256) public latestBadgeOf;
    mapping(bytes32 => bool) public usedScoreHashes;

    event BadgeMinted(
        address indexed user,
        uint256 indexed tokenId,
        uint8 riskBand,
        bytes32 indexed scoreHash,
        uint256 issuedAt
    );

    constructor(address initialOwner, address initialSigner)
        ERC721("CREDITSCORE Badge", "CSB")
        Ownable(initialOwner)
    {
        signer = initialSigner;
    }

    function setSigner(address newSigner) external onlyOwner {
        signer = newSigner;
    }

    function mintBadge(
        address user,
        uint8 riskBand,
        bytes32 scoreHash,
        string calldata metadataURI,
        bytes calldata signature
    ) external {
        require(msg.sender == user, "Only user can mint");
        require(!usedScoreHashes[scoreHash], "Score already used");
        require(_verify(user, riskBand, scoreHash, metadataURI, signature), "Invalid signature");

        uint256 tokenId = ++nextTokenId;
        usedScoreHashes[scoreHash] = true;
        latestBadgeOf[user] = tokenId;

        _safeMint(user, tokenId);
        _setTokenURI(tokenId, metadataURI);

        emit BadgeMinted(user, tokenId, riskBand, scoreHash, block.timestamp);
    }

    function _verify(
        address user,
        uint8 riskBand,
        bytes32 scoreHash,
        string calldata metadataURI,
        bytes calldata signature
    ) internal view returns (bool) {
        bytes32 digest = keccak256(abi.encodePacked(address(this), block.chainid, user, riskBand, scoreHash, metadataURI));
        bytes32 ethSignedDigest = MessageHashUtils.toEthSignedMessageHash(digest);
        return ECDSA.recover(ethSignedDigest, signature) == signer;
    }

    function transferFrom(address, address, uint256) public pure override(ERC721, IERC721) {
        revert("Soulbound");
    }

    function safeTransferFrom(address, address, uint256, bytes memory) public pure override(ERC721, IERC721) {
        revert("Soulbound");
    }
}
